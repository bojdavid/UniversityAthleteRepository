import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AthleteProfileRepository } from '../repositories/athlete-profile.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { DocumentRepository } from '../../documents/repositories/document.repository';
import { AthleteSportRepository } from '../repositories/athlete-sport.repository';
import { AthleteSportsService } from './athlete-sports.service';
import { AthleteRegistrationService } from './athlete-registration.service';
import { CreateAthleteRequestDto } from '../dto/create-athlete-request.dto';
import { UpdateAthleteProfileDto } from '../dto/update-athlete-profile.dto';
import { CreateDocumentDto } from '../../documents/dto/create-document.dto';
import { UserRole, AccountStatus, AthleteSportStatus, VerificationStatus } from '../../common/entities/base.entity';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { AthleteProfile } from '../entities/athlete-profile.entity';

@Injectable()
export class AthletesService {
    constructor(
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly userRepository: UserRepository,
        private readonly documentRepository: DocumentRepository,
        private readonly athleteSportRepository: AthleteSportRepository,
        private readonly athleteSportsService: AthleteSportsService,
        private readonly athleteRegistrationService: AthleteRegistrationService,
        private readonly dataSource: DataSource,
    ) {}

    // Delegations for sport memberships & registrations
    getSportAthletes = (sportId: string) => this.athleteSportsService.getSportAthletes(sportId);
    joinSport = (athleteProfileId: string, sportId: string, isPrimary: boolean = false) =>
        this.athleteSportsService.joinSport(athleteProfileId, sportId, isPrimary);
    leaveSport = (athleteProfileId: string, sportId: string) =>
        this.athleteSportsService.leaveSport(athleteProfileId, sportId);

    registerAthlete = (dto: CreateAthleteRequestDto) => this.athleteRegistrationService.registerAthlete(dto);
    registerLegacyAthlete = (dto: CreateAthleteRequestDto, adminId: string) =>
        this.athleteRegistrationService.registerLegacyAthlete(dto, adminId);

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

    async findAll(
        paginationDto: PaginationDto,
        filters?: { sport?: string; status?: string },
    ): Promise<PaginatedResultDto<AthleteProfile | any>> {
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
                `(athlete.matricNumber ILIKE :search
                  OR athlete.firstName ILIKE :search
                  OR athlete.lastName ILIKE :search
                  OR CONCAT(athlete.firstName, ' ', athlete.lastName) ILIKE :search
                  OR faculty.name ILIKE :search
                  OR department.name ILIKE :search
                  OR EXISTS (
                      SELECT 1 FROM athlete_sports s_as
                      INNER JOIN sports s_sp ON s_sp.id = s_as.sport_id
                      WHERE s_as.athlete_profile_id = athlete.id
                        AND s_as.status = 'active' AND s_as.deleted_at IS NULL
                        AND s_sp.name ILIKE :search
                  ))`,
                { search: `%${search}%` }
            );
        }

        // Use EXISTS so filtering by sport doesn't strip the athlete's other sports from the join
        if (filters?.sport) {
            query.andWhere(
                `EXISTS (
                    SELECT 1 FROM athlete_sports f_as
                    INNER JOIN sports f_sp ON f_sp.id = f_as.sport_id
                    WHERE f_as.athlete_profile_id = athlete.id
                      AND f_as.status = 'active' AND f_as.deleted_at IS NULL
                      AND (f_sp.name ILIKE :sportName OR CAST(f_sp.id AS text) = :sportRaw)
                )`,
                { sportName: filters.sport, sportRaw: filters.sport }
            );
        }

        const validStatuses = Object.values(VerificationStatus) as string[];
        if (filters?.status && validStatuses.includes(filters.status)) {
            query.andWhere('athlete.verificationStatus = :status', { status: filters.status });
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
            .leftJoinAndSelect('athlete.captainHistories', 'captainHistories')
            .leftJoinAndSelect('captainHistories.sport', 'captainSport')
            .leftJoinAndSelect('captainHistories.assignedBy', 'captainAssignedBy')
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
            .leftJoinAndSelect('athlete.captainHistories', 'captainHistories')
            .leftJoinAndSelect('captainHistories.sport', 'captainSport')
            .where('athlete.id = :id', { id });

        const profile = await query.getOne();
        if (!profile) throw new NotFoundException('Athlete not found');

        const mapped = this.mapAthleteProfile(profile);

        if (requestUser) {
            mapped.email = profile.user?.email;
        } else {
            delete mapped.phoneNumber;
            delete mapped.socialHandles;
        }

        delete mapped.matricNumber;
        delete mapped.dateOfBirth;

        return mapped;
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

                for (const assignment of currentSports) {
                    if (assignment.status === AthleteSportStatus.ACTIVE && !updateDto.sportIds.includes(assignment.sport.id)) {
                        assignment.status = AthleteSportStatus.LEFT;
                        assignment.leftAt = new Date();
                        await athleteSportRepo.save(assignment);
                    }
                }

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

            const { sportIds, facultyId, departmentId, verifiedById, ...safeFields } = updateDto as any;
            for (const key of Object.keys(safeFields)) {
                if (safeFields[key] === '') {
                    safeFields[key] = null;
                }
            }
            Object.assign(profile, safeFields);
            if (facultyId !== undefined) profile.faculty = facultyId ? ({ id: facultyId } as any) : null;
            if (departmentId !== undefined) profile.department = departmentId ? ({ id: departmentId } as any) : null;
            if (verifiedById !== undefined) profile.verifiedBy = verifiedById ? ({ id: verifiedById } as any) : null;
            return athleteRepo.save(profile);
        });
    }

    async changeDepartmentFaculty(id: string, facultyId: string, departmentId: string) {
        return this.updateAthleteProfile(id, { facultyId, departmentId });
    }

    async uploadDocument(athleteProfileId: string, documentDto: CreateDocumentDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const docRepo = this.documentRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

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
            if (!profile) throw new NotFoundException('Athlete profile not found');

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
            if (!profile) throw new NotFoundException('Athlete profile not found');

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
            if (!profile) throw new NotFoundException('Athlete profile not found');

            await athleteRepo.softDelete(id);
            if (profile.user) {
                await userRepo.softDelete(profile.user.id);
            }

            return { message: 'Athlete deleted successfully' };
        });
    }
}
