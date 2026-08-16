import { Injectable, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AthleteProfileRepository } from '../repositories/athlete-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { DocumentRepository } from '../../documents/repositories/document.repository';
import { CreateAthleteRequestDto } from '../dto/create-athlete-request.dto';
import { UpdateAthleteProfileDto } from '../dto/update-athlete-profile.dto';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';
import { AthleteSportRepository } from '../repositories/athlete-sport.repository';
import { SportRepository } from '../../sports/repositories/sport.repository';
import { CreateDocumentDto } from '../../documents/dto/create-document.dto';
import { UserRole, AccountStatus, VerificationStatus, AthleteSportStatus } from '../../common/entities/base.entity';
import * as bcrypt from 'bcrypt';
import { AthleteAlreadyExistsException } from '../../common/exceptions/domain.exceptions';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { AthleteProfile } from '../entities/athlete-profile.entity';

@Injectable()
export class AthletesService {
    constructor(
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly documentRepository: DocumentRepository,
        private readonly adminProfileRepository: AdminProfileRepository,
        private readonly athleteSportRepository: AthleteSportRepository,
        private readonly sportRepository: SportRepository,
        private readonly dataSource: DataSource,
    ) {}

    private mapAthleteProfile(profile: any): any {
        if (!profile) return profile;
        const mapped = { ...profile };
        if (mapped.athleteSports) {
            mapped.sports = mapped.athleteSports.map((as: any) => {
                const sport = as.sport;
                if (sport && sport.coachSports && sport.coachSports.length > 0) {
                    sport.coach = sport.coachSports[0].coachProfile;
                }
                if (sport) {
                    delete sport.coachSports;
                }
                return sport;
            }).filter(Boolean);
            delete mapped.athleteSports;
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

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<AthleteProfile | any>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.athleteProfileRepository.getRepository();
        const query = repo.createQueryBuilder('athlete')
            .leftJoinAndSelect('athlete.user', 'user')
            .leftJoinAndSelect('athlete.faculty', 'faculty')
            .leftJoinAndSelect('athlete.department', 'department')
            .leftJoinAndSelect('athlete.athleteSports', 'athleteSports', "athleteSports.status = 'active'")
            .leftJoinAndSelect('athleteSports.sport', 'sport')
            .where('athlete.deletedAt IS NULL');

        if (search) {
            query.andWhere(
                '(athlete.matricNumber ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search)',
                { search: `%${search}%` }
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('athlete.createdAt', 'DESC')
            .getManyAndCount();

        return {
            data: data.map(d => this.mapAthleteProfile(d)),
            meta: { total, limit, offset },
        };
    }

    async findById(id: string, requestUser?: any): Promise<AthleteProfile> {
        const repo = this.athleteProfileRepository.getRepository();
        const query = repo.createQueryBuilder('athlete')
            .leftJoinAndSelect('athlete.user', 'user')
            .leftJoinAndSelect('athlete.faculty', 'faculty')
            .leftJoinAndSelect('athlete.department', 'department')
            .leftJoinAndSelect('athlete.athleteSports', 'athleteSports', "athleteSports.status = 'active'")
            .leftJoinAndSelect('athleteSports.sport', 'sport')
            .leftJoinAndSelect('sport.coachSports', 'coachSports', "coachSports.is_active = true")
            .leftJoinAndSelect('coachSports.coachProfile', 'coachProfile')
            .leftJoinAndSelect('coachProfile.user', 'coachUser')
            .leftJoinAndSelect('athlete.achievements', 'achievements')
            .leftJoinAndSelect('achievements.achievementType', 'achievementType')
            .leftJoinAndSelect('athlete.competitions', 'competitions')
            .leftJoinAndSelect('competitions.competitionType', 'competitionType')
            .where('athlete.id = :id', { id });
            
        const profile = await query.getOne();
        
        if (!profile) throw new NotFoundException('Athlete not found');
        
        if (requestUser && requestUser.role === UserRole.ATHLETE && profile.user.id !== requestUser.id) {
            throw new ForbiddenException('You can only view your own profile');
        }
        
        return this.mapAthleteProfile(profile);
    }

    async findPublicById(id: string, requestUser?: any): Promise<any> {
        const repo = this.athleteProfileRepository.getRepository();
        const query = repo.createQueryBuilder('athlete')
            .leftJoinAndSelect('athlete.user', 'user')
            .leftJoinAndSelect('athlete.faculty', 'faculty')
            .leftJoinAndSelect('athlete.department', 'department')
            .leftJoinAndSelect('athlete.athleteSports', 'athleteSports', "athleteSports.status = 'active'")
            .leftJoinAndSelect('athleteSports.sport', 'sport')
            .leftJoinAndSelect('sport.coachSports', 'coachSports', "coachSports.is_active = true")
            .leftJoinAndSelect('coachSports.coachProfile', 'coachProfile')
            .leftJoinAndSelect('coachProfile.user', 'coachUser')
            .leftJoinAndSelect('athlete.achievements', 'achievements', "achievements.review_status = 'approved'")
            .leftJoinAndSelect('achievements.achievementType', 'achievementType')
            .leftJoinAndSelect('athlete.competitions', 'competitions', "competitions.review_status = 'approved'")
            .leftJoinAndSelect('competitions.competitionType', 'competitionType')
            .where('athlete.id = :id', { id });
            
        const profile = await query.getOne();
        
        if (!profile) throw new NotFoundException('Athlete not found');
        
        const mapped = this.mapAthleteProfile(profile);

        if (requestUser) {
            // Authenticated user: attach email and leave phone/socials intact
            mapped.email = profile.user?.email;
        } else {
            // Unauthenticated user: strip sensitive contact details
            delete mapped.phoneNumber;
            delete mapped.socialHandles;
        }

        // Always strip these
        delete mapped.matricNumber;
        delete mapped.dateOfBirth;
        
        return mapped;
    }


    async registerAthlete(dto: CreateAthleteRequestDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new AthleteAlreadyExistsException(dto.user.email);
            }

            const existingMatric = await athleteRepo.findOne({ where: { matricNumber: dto.profile.matricNumber } });
            if (existingMatric) {
                throw new AthleteAlreadyExistsException(dto.profile.matricNumber);
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(dto.user.passwordHash, salt);

            const user = userRepo.create({
                ...dto.user,
                passwordHash: hashedPassword,
                role: dto.user.role || UserRole.ATHLETE,
                accountStatus: dto.user.accountStatus || AccountStatus.PENDING_VERIFICATION,
            });

            const savedUser = await userRepo.save(user);

            const athleteProfile = athleteRepo.create({
                ...dto.profile,
                user: savedUser,
                verificationStatus: VerificationStatus.PENDING,
            });

            await athleteRepo.save(athleteProfile);

            if (dto.profile.sportIds && dto.profile.sportIds.length > 0) {
                const athleteSportRepo = this.athleteSportRepository.getRepository(manager);
                for (const sportId of dto.profile.sportIds) {
                    const assignment = athleteSportRepo.create({
                        athleteProfile: athleteProfile,
                        sport: { id: sportId } as any,
                        isPrimary: false,
                        status: AthleteSportStatus.ACTIVE,
                        joinedAt: new Date(),
                    });
                    await athleteSportRepo.save(assignment);
                }
            }

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }

    async registerLegacyAthlete(dto: CreateAthleteRequestDto, adminId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const adminRepo = this.adminProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new AthleteAlreadyExistsException(dto.user.email);
            }

            const existingMatric = await athleteRepo.findOne({ where: { matricNumber: dto.profile.matricNumber } });
            if (existingMatric) {
                throw new AthleteAlreadyExistsException(dto.profile.matricNumber);
            }

            const adminProfile = await adminRepo.findOne({ where: { user: { id: adminId } } });
            if (!adminProfile) {
                throw new NotFoundException('Admin profile not found');
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(dto.user.passwordHash, salt);

            const user = userRepo.create({
                ...dto.user,
                passwordHash: hashedPassword,
                role: UserRole.ATHLETE,
                accountStatus: AccountStatus.ACTIVE,
            });

            const savedUser = await userRepo.save(user);

            const athleteProfile = athleteRepo.create({
                ...dto.profile,
                user: savedUser,
                verificationStatus: VerificationStatus.APPROVED,
                verifiedBy: adminProfile,
                verifiedAt: new Date(),
                verificationNotes: 'Legacy athlete registered by administrator',
            });

            await athleteRepo.save(athleteProfile);

            if (dto.profile.sportIds && dto.profile.sportIds.length > 0) {
                const athleteSportRepo = this.athleteSportRepository.getRepository(manager);
                for (const sportId of dto.profile.sportIds) {
                    const assignment = athleteSportRepo.create({
                        athleteProfile: athleteProfile,
                        sport: { id: sportId } as any,
                        isPrimary: false,
                        status: AthleteSportStatus.ACTIVE,
                        joinedAt: new Date(),
                    });
                    await athleteSportRepo.save(assignment);
                }
            }

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }

    async updateAthleteProfile(id: string, updateDto: UpdateAthleteProfileDto, requestUser?: any) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }

            if (requestUser && requestUser.role === UserRole.ATHLETE && profile.user.id !== requestUser.id) {
                throw new ForbiddenException('You can only update your own profile');
            }

            if (updateDto.sportIds) {
                const athleteSportRepo = this.athleteSportRepository.getRepository(manager);
                const currentSports = await athleteSportRepo.find({
                    where: { athleteProfile: { id: profile.id } },
                    relations: { sport: true }
                });

                // Deactivate sports not in the new list
                for (const assignment of currentSports) {
                    if (assignment.status === AthleteSportStatus.ACTIVE && !updateDto.sportIds.includes(assignment.sport.id)) {
                        assignment.status = AthleteSportStatus.LEFT;
                        assignment.leftAt = new Date();
                        await athleteSportRepo.save(assignment);
                    }
                }

                // Activate sports in the new list
                for (const sportId of updateDto.sportIds) {
                    const existing = currentSports.find(cs => cs.sport.id === sportId);
                    if (existing) {
                        if (existing.status !== AthleteSportStatus.ACTIVE) {
                            existing.status = AthleteSportStatus.ACTIVE;
                            existing.leftAt = null;
                            existing.joinedAt = new Date();
                            await athleteSportRepo.save(existing);
                        }
                    } else {
                        const assignment = athleteSportRepo.create({
                            athleteProfile: profile,
                            sport: { id: sportId } as any,
                            isPrimary: false,
                            status: AthleteSportStatus.ACTIVE,
                            joinedAt: new Date(),
                        });
                        await athleteSportRepo.save(assignment);
                    }
                }
            }

            // Strip relational ID fields from DTO before assigning to the TypeORM entity.
            // These fields (sportIds, facultyId, departmentId, verifiedById) are raw UUIDs
            // and cannot be directly assigned to TypeORM relation columns — doing so would
            // corrupt the entity and may cause unexpected TypeORM behaviour.
            const { sportIds, facultyId, departmentId, verifiedById, ...safeFields } = updateDto as any;
            Object.assign(profile, safeFields);
            if (facultyId) profile.faculty = { id: facultyId } as any;
            if (departmentId) profile.department = { id: departmentId } as any;
            if (verifiedById) profile.verifiedBy = { id: verifiedById } as any;
            return athleteRepo.save(profile);
        });
    }

    async changeDepartmentFaculty(id: string, facultyId: string, departmentId: string) {
        // Since we are validating in controller, we just update the profile directly
        return this.updateAthleteProfile(id, { facultyId, departmentId });
    }

    async uploadDocument(athleteProfileId: string, documentDto: CreateDocumentDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const docRepo = this.documentRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            // Load the user relation so uploadedBy is never undefined.
            const profile = await athleteRepo.findOne({ where: { id: athleteProfileId }, relations: { user: true } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }

            const document = docRepo.create({
                ...documentDto,
                athleteProfile: profile,
                uploadedBy: profile.user,
            });

            return docRepo.save(document);
        });
    }
    async suspendAthlete(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }
            
            profile.user.accountStatus = AccountStatus.SUSPENDED;
            await userRepo.save(profile.user);
            
            return { message: 'Athlete suspended successfully' };
        });
    }

    async activateAthlete(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }
            
            profile.user.accountStatus = AccountStatus.ACTIVE;
            await userRepo.save(profile.user);
            
            return { message: 'Athlete activated successfully' };
        });
    }

    async softDeleteAthlete(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await athleteRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) {
                throw new NotFoundException('Athlete profile not found');
            }
            
            await athleteRepo.softDelete(id);
            if (profile.user) {
                await userRepo.softDelete(profile.user.id);
            }
            
            return { message: 'Athlete deleted successfully' };
        });
    }

    async getSportAthletes(sportId: string) {
        const repo = this.athleteSportRepository.getRepository();
        const athletes = await repo.createQueryBuilder('as')
            .leftJoinAndSelect('as.athleteProfile', 'athlete')
            .leftJoinAndSelect('athlete.user', 'user')
            .leftJoinAndSelect('athlete.faculty', 'faculty')
            .leftJoinAndSelect('athlete.department', 'department')
            .where('as.sport_id = :sportId', { sportId })
            .andWhere("as.status IN ('active', 'graduated')")
            .getMany();

        return athletes.map(as => ({
            id: as.athleteProfile.id,
            firstName: as.athleteProfile.firstName,
            lastName: as.athleteProfile.lastName,
            matricNumber: as.athleteProfile.matricNumber,
            profilePhoto: as.athleteProfile.user?.profileImageUrl || null,
            faculty: as.athleteProfile.faculty?.name || null,
            department: as.athleteProfile.department?.name || null,
            joinedAt: as.joinedAt,
            isPrimary: as.isPrimary,
            sportStatus: as.status,
            verificationStatus: as.athleteProfile.verificationStatus,
        }));
    }

    async joinSport(athleteProfileId: string, sportId: string, isPrimary: boolean = false) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteSportRepo = this.athleteSportRepository.getRepository(manager);
            const sportRepo = this.sportRepository.getRepository(manager);

            const sport = await sportRepo.findOne({ where: { id: sportId } });
            if (!sport) throw new NotFoundException('Sport not found');

            const existing = await athleteSportRepo.findOne({
                where: { athleteProfile: { id: athleteProfileId } as any, sport: { id: sportId } as any }
            });

            if (existing && existing.status === AthleteSportStatus.ACTIVE) {
                throw new ConflictException('Athlete is already active in this sport');
            }

            if (existing) {
                existing.status = AthleteSportStatus.ACTIVE;
                existing.leftAt = null;
                existing.joinedAt = new Date(); // Reset joined at since they are rejoining
                return athleteSportRepo.save(existing);
            }

            const assignment = athleteSportRepo.create({
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
                isPrimary,
                status: AthleteSportStatus.ACTIVE,
                joinedAt: new Date(),
            });

            return athleteSportRepo.save(assignment);
        });
    }

    async leaveSport(athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteSportRepo = this.athleteSportRepository.getRepository(manager);

            const assignment = await athleteSportRepo.findOne({
                where: { athleteProfile: { id: athleteProfileId } as any, sport: { id: sportId } as any, status: AthleteSportStatus.ACTIVE }
            });

            if (!assignment) {
                throw new NotFoundException('Athlete is not actively in this sport');
            }

            assignment.status = AthleteSportStatus.LEFT;
            assignment.leftAt = new Date();
            
            return athleteSportRepo.save(assignment);
        });
    }
}
