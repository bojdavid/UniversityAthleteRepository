import { Injectable, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CoachProfileRepository } from '../repositories/coach-profile.repository';
import { CoachSportRepository } from '../repositories/coach-sport.repository';
import { CaptainHistoryRepository } from '../../athletes/repositories/captain-history.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { CreateCoachRequestDto } from '../dto/create-coach-request.dto';
import { UpdateCoachProfileDto } from '../dto/update-coach-profile.dto';
import { CreateCoachSportDto } from '../dto/create-coach-sport.dto';
import { UserRole, AccountStatus, VerificationStatus } from '../../common/entities/base.entity';
import * as bcrypt from 'bcrypt';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { CoachProfile } from '../entities/coach-profile.entity';

@Injectable()
export class CoachesService {
    constructor(
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly coachSportRepository: CoachSportRepository,
        private readonly captainHistoryRepository: CaptainHistoryRepository,
        private readonly userRepository: UserRepository,
        private readonly dataSource: DataSource,
    ) {}

    private mapCoachProfile(profile: any): any {
        if (!profile) return profile;
        const mapped = { ...profile };
        if (mapped.coachSports) {
            const activeSportAssignment = mapped.coachSports.find((cs: any) => cs.isActive);
            mapped.sport = activeSportAssignment ? activeSportAssignment.sport : null;
            delete mapped.coachSports;
        }
        if (mapped.user?.profileImageUrl) {
            mapped.profilePhoto = mapped.user.profileImageUrl;
        } else if (mapped.user === null || mapped.user === undefined) {
            // Keep existing profilePhoto if user not joined but profilePhoto was aliased
        } else {
            mapped.profilePhoto = null;
        }
        delete mapped.user;
        return mapped;
    }

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<CoachProfile | any>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.coachProfileRepository.getRepository();
        const query = repo.createQueryBuilder('coach')
            .leftJoinAndSelect('coach.user', 'user')
            .leftJoinAndSelect('coach.coachSports', 'coachSports', 'coachSports.isActive = true')
            .where('coach.deletedAt IS NULL');

        if (search) {
            query.andWhere(
                '(coach.staffId ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search)',
                { search: `%${search}%` }
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('coach.createdAt', 'DESC')
            .getManyAndCount();

        return {
            data: data.map(d => this.mapCoachProfile(d)),
            meta: { total, limit, offset },
        };
    }

    async findById(id: string, requestUser?: any): Promise<CoachProfile> {
        const repo = this.coachProfileRepository.getRepository();
        const profile = await repo.createQueryBuilder('coach')
            .leftJoin('coach.user', 'user')
            .addSelect(['user.profileImageUrl', 'user.id']) // Need user.id for authorization check below
            .leftJoinAndSelect('coach.coachSports', 'coachSports')
            .leftJoinAndSelect('coachSports.sport', 'sport')
            .where('coach.id = :id', { id })
            .getOne();
        
        if (!profile) throw new NotFoundException('Coach not found');
        
        // A coach can only view their own full profile; Admin sees all
        if (requestUser && requestUser.role === UserRole.COACH && profile.user.id !== requestUser.id) {
            throw new ForbiddenException('You do not have permission to view this profile');
        }

        return this.mapCoachProfile(profile);
    }

    // Returns only non-sensitive fields — safe for unauthenticated callers
    async findAllPublic(paginationDto: PaginationDto) {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.coachProfileRepository.getRepository();
        const query = repo.createQueryBuilder('coach')
            .leftJoinAndSelect('coach.coachSports', 'coachSports', 'coachSports.isActive = true')
            .leftJoinAndSelect('coachSports.sport', 'sport')
            .leftJoinAndSelect('coach.user', 'user')
            .where('coach.deletedAt IS NULL');

        if (search) {
            query.andWhere(
                '(coach.staffId ILIKE :search OR coach.firstName ILIKE :search OR coach.lastName ILIKE :search)',
                { search: `%${search}%` }
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('coach.createdAt', 'DESC')
            .getManyAndCount();

        const mappedData = data.map(d => {
            const mapped = this.mapCoachProfile(d);
            delete mapped.phoneNumber;
            delete mapped.dateOfBirth;
            return mapped;
        });

        return {
            data: mappedData,
            meta: { total, limit, offset },
        };
    }

    async findByIdPublic(id: string, requestUser?: any) {
        const repo = this.coachProfileRepository.getRepository();
        const profile = await repo.createQueryBuilder('coach')
            .leftJoinAndSelect('coach.coachSports', 'coachSports', 'coachSports.isActive = true')
            .leftJoinAndSelect('coach.user', 'user')
            .leftJoinAndSelect('coachSports.sport', 'sport')
            .where('coach.id = :id AND coach.deletedAt IS NULL', { id })
            .getOne();

        if (!profile) throw new NotFoundException('Coach not found');
        
        const mapped = this.mapCoachProfile(profile);

        if (requestUser) {
            mapped.email = profile.user?.email;
        } else {
            delete mapped.phoneNumber;
            delete mapped.socialHandles;
        }

        delete mapped.dateOfBirth;
        return mapped;
    }

    async registerCoach(dto: CreateCoachRequestDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new ConflictException('User with this email already exists');
            }

            const existingStaff = await coachRepo.findOne({ where: { staffId: dto.profile.staffId } });
            if (existingStaff) {
                throw new ConflictException('Coach with this staff ID already exists');
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(dto.user.passwordHash, salt);

            const user = userRepo.create({
                ...dto.user,
                passwordHash: hashedPassword,
                role: dto.user.role || UserRole.COACH,
                accountStatus: dto.user.accountStatus || AccountStatus.ACTIVE,
            });

            const savedUser = await userRepo.save(user);

            const coachProfile = coachRepo.create({
                ...dto.profile,
                user: savedUser,
                isActive: true,
            });

            await coachRepo.save(coachProfile);

            if (dto.profile.sportId) {
                const coachSportRepo = this.coachSportRepository.getRepository(manager);
                const currentActiveCoach = await coachSportRepo.findOne({
                    where: { sport: { id: dto.profile.sportId }, isActive: true }
                });

                if (currentActiveCoach) {
                    currentActiveCoach.isActive = false;
                    currentActiveCoach.endDate = new Date();
                    await coachSportRepo.save(currentActiveCoach);
                }

                const assignment = coachSportRepo.create({
                    coachProfile: coachProfile,
                    sport: { id: dto.profile.sportId } as any,
                    isActive: true,
                    startDate: new Date(),
                });
                await coachSportRepo.save(assignment);
            }

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }

    async updateCoachProfile(id: string, updateDto: UpdateCoachProfileDto, requestUser?: any) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            
            if (!profile) {
                throw new NotFoundException('Coach profile not found');
            }

            if (requestUser && requestUser.role === UserRole.COACH && profile.user.id !== requestUser.id) {
                throw new ForbiddenException('You can only update your own profile');
            }

            if (updateDto.sportId) {
                const coachSportRepo = this.coachSportRepository.getRepository(manager);
                
                // Deactivate coach from previous sports
                const previousSports = await coachSportRepo.find({
                    where: { coachProfile: { id: profile.id }, isActive: true },
                    relations: { sport: true }
                });
                
                for (const oldSport of previousSports) {
                    if (oldSport.sport.id !== updateDto.sportId) {
                        oldSport.isActive = false;
                        oldSport.endDate = new Date();
                        await coachSportRepo.save(oldSport);
                    }
                }

                // Deactivate current coach of the new sport if it's someone else
                const currentActiveCoach = await coachSportRepo.findOne({
                    where: { sport: { id: updateDto.sportId }, isActive: true },
                    relations: { coachProfile: true }
                });

                if (currentActiveCoach && currentActiveCoach.coachProfile.id !== profile.id) {
                    currentActiveCoach.isActive = false;
                    currentActiveCoach.endDate = new Date();
                    await coachSportRepo.save(currentActiveCoach);
                }

                // Assign this coach to the new sport if not already
                const existingAssignment = await coachSportRepo.findOne({
                    where: { coachProfile: { id: profile.id }, sport: { id: updateDto.sportId } },
                    withDeleted: true
                });
                
                if (!existingAssignment) {
                    const assignment = coachSportRepo.create({
                        coachProfile: profile,
                        sport: { id: updateDto.sportId } as any,
                        isActive: true,
                        startDate: new Date(),
                    });
                    await coachSportRepo.save(assignment);
                } else if (!existingAssignment.isActive || existingAssignment.deletedAt) {
                    existingAssignment.isActive = true;
                    existingAssignment.deletedAt = null;
                    existingAssignment.startDate = new Date();
                    existingAssignment.endDate = null;
                    await coachSportRepo.save(existingAssignment);
                }
            }

            Object.assign(profile, updateDto);
            return coachRepo.save(profile);
        });
    }

    async assignCoachToSport(dto: CreateCoachSportDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachSportRepo = this.coachSportRepository.getRepository(manager);
            
            // Check if this coach is already assigned to this sport
            const existingAssignment = await coachSportRepo.findOne({
                where: { coachProfile: { id: dto.coachProfileId }, sport: { id: dto.sportId } },
                withDeleted: true
            });
            
            if (existingAssignment && existingAssignment.isActive && !existingAssignment.deletedAt) {
                return existingAssignment; // Already assigned and active
            }

            // Find current active coach for this sport
            const currentActiveCoach = await coachSportRepo.findOne({
                where: { sport: { id: dto.sportId }, isActive: true }
            });

            if (currentActiveCoach && currentActiveCoach.coachProfile.id !== dto.coachProfileId) {
                // Deactivate current coach (making them an ex-coach)
                currentActiveCoach.isActive = false;
                currentActiveCoach.endDate = new Date();
                await coachSportRepo.save(currentActiveCoach);
            }

            if (existingAssignment) {
                existingAssignment.isActive = true;
                existingAssignment.deletedAt = null;
                existingAssignment.startDate = new Date();
                existingAssignment.endDate = null;
                return coachSportRepo.save(existingAssignment);
            }

            const assignment = coachSportRepo.create({
                ...dto,
                coachProfile: { id: dto.coachProfileId } as any,
                sport: { id: dto.sportId } as any,
                isActive: true,
                startDate: new Date(),
            });
            return coachSportRepo.save(assignment);
        });
    }

    async getSportCoachesHistory(sportId: string) {
        const repo = this.coachSportRepository.getRepository();
        const coaches = await repo.createQueryBuilder('cs')
            .leftJoinAndSelect('cs.coachProfile', 'coach')
            .where('cs.sport_id = :sportId', { sportId })
            .orderBy('cs.start_date', 'DESC')
            .getMany();

        return coaches.map(cs => ({
            id: cs.id,
            coachId: cs.coachProfile.id,
            firstName: cs.coachProfile.firstName,
            lastName: cs.coachProfile.lastName,
            startDate: cs.startDate,
            endDate: cs.endDate,
            isActive: cs.isActive,
            isPrimary: cs.isPrimary,
        }));
    }

    async removeCoachFromSport(coachProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachSportRepo = this.coachSportRepository.getRepository(manager);
            
            const assignment = await coachSportRepo.findOne({
                where: { coachProfile: { id: coachProfileId }, sport: { id: sportId }, isActive: true }
            });
            
            if (!assignment) {
                throw new NotFoundException('Coach is not assigned or already removed from this sport');
            }

            assignment.endDate = new Date();
            assignment.isActive = false;
            return coachSportRepo.save(assignment);
        });
    }

    async assignCaptain(coachUserId: string, athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const captainRepo = this.captainHistoryRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const coachSportRepo = this.coachSportRepository.getRepository(manager);
            
            const coach = await coachRepo.findOne({ where: { user: { id: coachUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found for the given user');

            // Verify the coach is actually assigned to this sport
            const coachSport = await coachSportRepo.findOne({
                where: { coachProfile: { id: coach.id }, sport: { id: sportId } }
            });

            if (!coachSport) {
                throw new ForbiddenException('You can only assign a captain for a sport you are coaching');
            }

            // Find current captain if exists and end their tenure
            const currentCaptain = await captainRepo.findOne({
                where: { sport: { id: sportId } as any, isCurrent: true }
            });

            if (currentCaptain) {
                currentCaptain.isCurrent = false;
                currentCaptain.endDate = new Date();
                await captainRepo.save(currentCaptain);
            }

            const newCaptain = captainRepo.create({
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
                assignedBy: coach,
                startDate: new Date(),
                isCurrent: true,
            });

            return captainRepo.save(newCaptain);
        });
    }

    async revokeCaptain(coachUserId: string, athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const captainRepo = this.captainHistoryRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const coachSportRepo = this.coachSportRepository.getRepository(manager);
            
            const coach = await coachRepo.findOne({ where: { user: { id: coachUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found');

            // Verify the coach is actually assigned to this sport
            const coachSport = await coachSportRepo.findOne({
                where: { coachProfile: { id: coach.id }, sport: { id: sportId } }
            });

            if (!coachSport) {
                throw new ForbiddenException('You can only revoke a captain for a sport you are coaching');
            }

            const currentCaptain = await captainRepo.findOne({
                where: { 
                    athleteProfile: { id: athleteProfileId } as any,
                    sport: { id: sportId } as any,
                    isCurrent: true 
                }
            });

            if (!currentCaptain) {
                throw new NotFoundException('This athlete is not currently a captain for this sport');
            }

            currentCaptain.isCurrent = false;
            currentCaptain.endDate = new Date();
            
            return captainRepo.save(currentCaptain);
        });
    }

    async activateCoach(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Coach profile not found');
            
            profile.user.accountStatus = AccountStatus.ACTIVE;
            await userRepo.save(profile.user);
            
            return { message: 'Coach activated successfully' };
        });
    }

    async suspendCoach(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Coach profile not found');
            
            profile.user.accountStatus = AccountStatus.SUSPENDED;
            await userRepo.save(profile.user);
            
            return { message: 'Coach suspended successfully' };
        });
    }

    async softDeleteCoach(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Coach profile not found');
            
            await coachRepo.softDelete(id);
            if (profile.user) {
                await userRepo.softDelete(profile.user.id);
            }
            
            return { message: 'Coach deleted successfully' };
        });
    }

    async approveCoach(id: string) {
        const repo = this.coachProfileRepository.getRepository();
        const profile = await repo.findOne({ where: { id } });
        if (!profile) throw new NotFoundException('Coach profile not found');
        
        profile.verificationStatus = VerificationStatus.APPROVED;
        await repo.save(profile);
        
        return { message: 'Coach approved successfully' };
    }
}
