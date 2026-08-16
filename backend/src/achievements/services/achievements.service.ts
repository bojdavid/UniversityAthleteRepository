import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AchievementRepository } from '../repositories/achievement.repository';
import { AchievementTypeRepository } from '../repositories/achievement-type.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { CoachProfileRepository } from '../../coaches/repositories/coach-profile.repository';
import { CaptainHistoryRepository } from '../../athletes/repositories/captain-history.repository';
import { CompetitionCriteriaRepository } from '../../competitions/repositories/competition-criteria.repository';
import { CreateAchievementDto } from '../dto/create-achievement.dto';
import { UpdateAchievementDto } from '../dto/update-achievement.dto';
import { ReviewStatus, UserRole } from '../../common/entities/base.entity';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { Achievement } from '../entities/achievement.entity';
import { AchievementType } from '../entities/achievement-type.entity';

@Injectable()
export class AchievementsService {
    constructor(
        private readonly achievementRepository: AchievementRepository,
        private readonly achievementTypeRepository: AchievementTypeRepository,
        private readonly competitionCriteriaRepository: CompetitionCriteriaRepository,
        private readonly userRepository: UserRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly captainHistoryRepository: CaptainHistoryRepository,
        private readonly dataSource: DataSource,
    ) {}

    // =========================================================================
    // HELPER: Sport Authorization Scoping
    // =========================================================================

    private async getUserAssignedSportIds(user: any): Promise<string[]> {
        if (!user) return [];
        if (user.role === UserRole.SPORTS_ADMIN) return []; // Full access

        const sportIds: string[] = [];

        if (user.role === UserRole.COACH) {
            const coachProfile = await this.coachProfileRepository.findOne({ user: { id: user.id } } as any, [
                'coachSports',
                'coachSports.sport',
            ]);
            if (coachProfile?.coachSports) {
                coachProfile.coachSports
                    .filter((cs: any) => cs.isActive)
                    .forEach((cs: any) => {
                        if (cs.sport?.id) sportIds.push(cs.sport.id);
                    });
            }
        }

        if (user.isCaptain || user.role === UserRole.ATHLETE) {
            const athleteProfile = await this.athleteProfileRepository.findOne({ user: { id: user.id } } as any);
            if (athleteProfile) {
                const captainHistories = await this.captainHistoryRepository.getRepository().find({
                    where: { athleteProfile: { id: athleteProfile.id }, isCurrent: true },
                    relations: { sport: true },
                });
                captainHistories.forEach((ch: any) => {
                    if (ch.sport?.id) sportIds.push(ch.sport.id);
                });
            }
        }

        return sportIds;
    }

    private async validateSportAccess(user: any, sportId: string): Promise<void> {
        if (user.role === UserRole.SPORTS_ADMIN) return;

        const assignedSports = await this.getUserAssignedSportIds(user);
        if (!assignedSports.includes(sportId)) {
            throw new ForbiddenException('You do not have permission to manage or review achievements for this sport');
        }
    }

    // =========================================================================
    // 1. ACHIEVEMENT TYPES (Reference)
    // =========================================================================

    async getAchievementTypes(): Promise<AchievementType[]> {
        return this.achievementTypeRepository.findActive();
    }

    // =========================================================================
    // 2. ATHLETE ACHIEVEMENTS CRUD & SUBMISSION
    // =========================================================================

    async createAchievement(dto: CreateAchievementDto, user: any): Promise<Achievement> {
        let athleteProfileId = dto.athleteProfileId;

        // If logged in as athlete, resolve athleteProfileId automatically
        if (user.role === UserRole.ATHLETE) {
            const athleteProfile = await this.athleteProfileRepository.findOne({ user: { id: user.id } } as any);
            if (!athleteProfile) throw new NotFoundException('Athlete profile not found for current user');
            athleteProfileId = athleteProfile.id;
        } else if (!athleteProfileId) {
            throw new BadRequestException('athleteProfileId is required when creating an achievement on behalf of an athlete');
        }

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.achievementRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const criteriaRepo = this.competitionCriteriaRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            let sportId = dto.sportId;
            let year = dto.year;
            let month = dto.month;

            if (dto.competitionCriteriaId) {
                const criteria = await criteriaRepo.findOne({
                    where: { id: dto.competitionCriteriaId },
                    relations: { sport: true },
                });
                if (criteria) {
                    sportId = sportId || criteria.sport?.id;
                    year = year || criteria.year;
                    month = month || criteria.month || undefined;
                }
            }

            const isAuthorizedReviewer = user.role === UserRole.COACH || user.role === UserRole.SPORTS_ADMIN || user.isCaptain;
            if (isAuthorizedReviewer && sportId) {
                await this.validateSportAccess(user, sportId);
            }

            const achievement = repo.create({
                athleteProfile: { id: athleteProfileId } as any,
                competition: dto.competitionId ? ({ id: dto.competitionId } as any) : null,
                competitionCriteria: dto.competitionCriteriaId ? ({ id: dto.competitionCriteriaId } as any) : null,
                sport: sportId ? ({ id: sportId } as any) : null,
                title: dto.title,
                medalResult: dto.medalResult || null,
                year,
                month: month ?? null,
                dateAwarded: dto.dateAwarded ? new Date(dto.dateAwarded) : null,
                achievementType: dto.achievementTypeId ? ({ id: dto.achievementTypeId } as any) : null,
                issuer: dto.issuer ?? null,
                category: dto.category ?? null,
                description: dto.description ?? null,
                reviewStatus: isAuthorizedReviewer ? ReviewStatus.APPROVED : ReviewStatus.PENDING,
                reviewedBy: isAuthorizedReviewer ? (currentUser || null) : null,
                reviewedAt: isAuthorizedReviewer ? new Date() : null,
                createdBy: currentUser || null,
            });

            return repo.save(achievement);
        });
    }

    async findAll(
        paginationDto: PaginationDto,
        filters?: {
            athleteProfileId?: string;
            sportId?: string;
            reviewStatus?: ReviewStatus;
            medalResult?: string;
            year?: number;
        },
    ): Promise<PaginatedResultDto<Achievement>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.achievementRepository.getRepository();
        const query = repo.createQueryBuilder('ach')
            .leftJoinAndSelect('ach.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('athleteProfile.user', 'athleteUser')
            .leftJoinAndSelect('ach.competition', 'competition')
            .leftJoinAndSelect('ach.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('competitionCriteria.competitionType', 'competitionType')
            .leftJoinAndSelect('ach.sport', 'sport')
            .leftJoinAndSelect('ach.achievementType', 'achievementType')
            .leftJoinAndSelect('ach.reviewedBy', 'reviewedBy')
            .where('ach.deletedAt IS NULL');

        if (filters?.athleteProfileId) {
            query.andWhere('ach.athlete_profile_id = :athleteProfileId', { athleteProfileId: filters.athleteProfileId });
        }
        if (filters?.sportId) {
            query.andWhere('ach.sport_id = :sportId', { sportId: filters.sportId });
        }
        if (filters?.reviewStatus) {
            query.andWhere('ach.reviewStatus = :reviewStatus', { reviewStatus: filters.reviewStatus });
        }
        if (filters?.medalResult) {
            query.andWhere('ach.medalResult = :medalResult', { medalResult: filters.medalResult });
        }
        if (filters?.year) {
            query.andWhere('ach.year = :year', { year: filters.year });
        }
        if (search) {
            query.andWhere(
                '(ach.title ILIKE :search OR ach.issuer ILIKE :search OR athleteProfile.firstName ILIKE :search OR athleteProfile.lastName ILIKE :search)',
                { search: `%${search}%` },
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('ach.year', 'DESC')
            .addOrderBy('ach.month', 'DESC')
            .addOrderBy('ach.createdAt', 'DESC')
            .getManyAndCount();

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<Achievement> {
        const repo = this.achievementRepository.getRepository();
        const ach = await repo.findOne({
            where: { id },
            relations: {
                athleteProfile: { user: true },
                competition: true,
                competitionCriteria: { competitionType: true },
                sport: true,
                achievementType: true,
                reviewedBy: true,
            },
        });
        if (!ach) throw new NotFoundException('Achievement not found');
        return ach;
    }

    async findPendingReviewForUser(user: any): Promise<Achievement[]> {
        if (user.role === UserRole.SPORTS_ADMIN) {
            return this.achievementRepository.findPendingReview();
        }
        const sportIds = await this.getUserAssignedSportIds(user);
        if (sportIds.length === 0) return [];
        return this.achievementRepository.findPendingReview(sportIds);
    }

    async updateAchievement(id: string, dto: UpdateAchievementDto, user: any): Promise<Achievement> {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.achievementRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            const ach = await repo.findOne({
                where: { id },
                relations: { athleteProfile: { user: true }, sport: true },
            });
            if (!ach) throw new NotFoundException('Achievement not found');

            // Athlete editing restriction
            if (user.role === UserRole.ATHLETE) {
                if (ach.athleteProfile?.user?.id !== user.id) {
                    throw new ForbiddenException('You can only update your own achievements');
                }
                if (ach.reviewStatus === ReviewStatus.APPROVED) {
                    throw new ForbiddenException('Approved achievements cannot be modified directly');
                }
                ach.reviewStatus = ReviewStatus.PENDING;
            }

            if (dto.competitionId !== undefined) {
                ach.competition = dto.competitionId ? ({ id: dto.competitionId } as any) : null;
            }
            if (dto.competitionCriteriaId !== undefined) {
                ach.competitionCriteria = dto.competitionCriteriaId ? ({ id: dto.competitionCriteriaId } as any) : null;
            }
            if (dto.sportId !== undefined) {
                ach.sport = dto.sportId ? ({ id: dto.sportId } as any) : null;
            }
            if (dto.achievementTypeId !== undefined) {
                ach.achievementType = dto.achievementTypeId ? ({ id: dto.achievementTypeId } as any) : null;
            }
            if (dto.title) ach.title = dto.title;
            if (dto.medalResult !== undefined) ach.medalResult = dto.medalResult || null;
            if (dto.year !== undefined) ach.year = dto.year;
            if (dto.month !== undefined) ach.month = dto.month ?? null;
            if (dto.dateAwarded !== undefined) ach.dateAwarded = dto.dateAwarded ? new Date(dto.dateAwarded) : null;
            if (dto.issuer !== undefined) ach.issuer = dto.issuer ?? null;
            if (dto.category !== undefined) ach.category = dto.category ?? null;
            if (dto.description !== undefined) ach.description = dto.description ?? null;

            ach.updatedBy = currentUser || null;
            return repo.save(ach);
        });
    }

    async reviewAchievement(id: string, status: ReviewStatus, comments: string | undefined, reviewerUser: any): Promise<Achievement> {
        const repo = this.achievementRepository.getRepository();
        const ach = await repo.findOne({
            where: { id },
            relations: { sport: true },
        });
        if (!ach) throw new NotFoundException('Achievement record not found');

        await this.validateSportAccess(reviewerUser, ach.sport?.id || '');

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const achRepo = this.achievementRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const reviewer = await userRepo.findOne({ where: { id: reviewerUser.id } });

            ach.reviewStatus = status;
            ach.reviewComments = comments || null;
            ach.reviewedBy = reviewer || null;
            ach.reviewedAt = new Date();

            return achRepo.save(ach);
        });
    }

    async softDeleteAchievement(id: string, user: any): Promise<{ message: string }> {
        const repo = this.achievementRepository.getRepository();
        const ach = await repo.findOne({
            where: { id },
            relations: { athleteProfile: { user: true }, sport: true },
        });
        if (!ach) throw new NotFoundException('Achievement not found');

        if (user.role === UserRole.ATHLETE && ach.athleteProfile?.user?.id !== user.id) {
            throw new ForbiddenException('You cannot delete this achievement');
        }
        if (user.role === UserRole.COACH || user.isCaptain) {
            await this.validateSportAccess(user, ach.sport?.id || '');
        }

        await repo.softDelete(id);
        return { message: 'Achievement deleted' };
    }
}
