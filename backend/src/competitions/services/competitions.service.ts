import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CompetitionRepository } from '../repositories/competition.repository';
import { CompetitionCriteriaRepository } from '../repositories/competition-criteria.repository';
import { CompetitionTypeRepository } from '../repositories/competition-type.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { CoachProfileRepository } from '../../coaches/repositories/coach-profile.repository';
import { CaptainHistoryRepository } from '../../athletes/repositories/captain-history.repository';
import { AchievementRepository } from '../../achievements/repositories/achievement.repository';
import { CreateCompetitionDto } from '../dto/create-competition.dto';
import { UpdateCompetitionDto } from '../dto/update-competition.dto';
import { CreateCompetitionCriteriaDto } from '../dto/create-competition-criteria.dto';
import { UpdateCompetitionCriteriaDto } from '../dto/update-competition-criteria.dto';
import { CreateCompetitionTypeDto } from '../dto/create-competition-type.dto';
import { UpdateCompetitionTypeDto } from '../dto/update-competition-type.dto';
import { ReviewStatus, UserRole } from '../../common/entities/base.entity';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { Competition } from '../entities/competition.entity';
import { CompetitionCriteria } from '../entities/competition-criteria.entity';
import { CompetitionType } from '../entities/competition-type.entity';

@Injectable()
export class CompetitionsService {
    constructor(
        private readonly competitionRepository: CompetitionRepository,
        private readonly competitionCriteriaRepository: CompetitionCriteriaRepository,
        private readonly competitionTypeRepository: CompetitionTypeRepository,
        private readonly achievementRepository: AchievementRepository,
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
            throw new ForbiddenException('You do not have permission to manage or review records for this sport');
        }
    }

    // =========================================================================
    // 1. COMPETITION TYPES
    // =========================================================================

    async getCompetitionTypes(): Promise<CompetitionType[]> {
        return this.competitionTypeRepository.findAll({
            where: { isActive: true },
            order: { name: 'ASC' } as any,
        });
    }

    async getAllCompetitionTypes(): Promise<CompetitionType[]> {
        return this.competitionTypeRepository.findAll({
            order: { name: 'ASC' } as any,
        });
    }

    async createCompetitionType(dto: CreateCompetitionTypeDto): Promise<CompetitionType> {
        const repo = this.competitionTypeRepository.getRepository();
        const existing = await repo.findOne({ where: { code: dto.code.toUpperCase() } });
        if (existing) {
            throw new BadRequestException(`Competition type with code ${dto.code} already exists`);
        }
        const compType = repo.create({
            ...dto,
            code: dto.code.toUpperCase(),
        });
        return repo.save(compType);
    }

    async updateCompetitionType(id: string, dto: UpdateCompetitionTypeDto): Promise<CompetitionType> {
        const repo = this.competitionTypeRepository.getRepository();
        const compType = await repo.findOne({ where: { id } });
        if (!compType) throw new NotFoundException('Competition type not found');

        if (dto.code) {
            dto.code = dto.code.toUpperCase();
            const existing = await repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== id) {
                throw new BadRequestException(`Competition type with code ${dto.code} already exists`);
            }
        }

        Object.assign(compType, dto);
        return repo.save(compType);
    }

    // =========================================================================
    // 2. COMPETITION CRITERIA (Coach-Managed Options)
    // =========================================================================

    async getCriteria(query: { sportId?: string; competitionTypeId?: string; year?: number; isActive?: boolean }): Promise<CompetitionCriteria[]> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const qb = repo.createQueryBuilder('crit')
            .leftJoinAndSelect('crit.competitionType', 'competitionType')
            .leftJoinAndSelect('crit.sport', 'sport')
            .leftJoinAndSelect('crit.competitionLevel', 'competitionLevel')
            .leftJoinAndSelect('crit.competitionCategory', 'competitionCategory')
            .leftJoinAndSelect('crit.createdBy', 'createdBy')
            .where('crit.deletedAt IS NULL');

        if (query.sportId) {
            qb.andWhere('crit.sport_id = :sportId', { sportId: query.sportId });
        }
        if (query.competitionTypeId) {
            qb.andWhere('crit.competition_type_id = :competitionTypeId', { competitionTypeId: query.competitionTypeId });
        }
        if (query.year) {
            qb.andWhere('crit.year = :year', { year: query.year });
        }
        if (query.isActive !== undefined) {
            qb.andWhere('crit.isActive = :isActive', { isActive: query.isActive });
        }

        return qb.orderBy('crit.year', 'DESC')
            .addOrderBy('crit.month', 'DESC')
            .addOrderBy('crit.name', 'ASC')
            .getMany();
    }

    async getCriteriaById(id: string): Promise<CompetitionCriteria> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const crit = await repo.findOne({
            where: { id },
            relations: {
                competitionType: true,
                sport: true,
                competitionLevel: true,
                competitionCategory: true,
                createdBy: true,
            },
        });
        if (!crit) throw new NotFoundException('Competition criteria option not found');
        return crit;
    }

    async createCriteria(dto: CreateCompetitionCriteriaDto, user: any): Promise<CompetitionCriteria> {
        await this.validateSportAccess(user, dto.sportId);

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const criteriaRepo = this.competitionCriteriaRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            const criteria = criteriaRepo.create({
                name: dto.name,
                year: dto.year,
                month: dto.month ?? null,
                startDate: dto.startDate ? new Date(dto.startDate) : null,
                endDate: dto.endDate ? new Date(dto.endDate) : null,
                location: dto.location ?? null,
                description: dto.description ?? null,
                isActive: dto.isActive !== undefined ? dto.isActive : true,
                competitionType: { id: dto.competitionTypeId } as any,
                sport: { id: dto.sportId } as any,
                competitionLevel: dto.competitionLevelId ? ({ id: dto.competitionLevelId } as any) : null,
                competitionCategory: dto.competitionCategoryId ? ({ id: dto.competitionCategoryId } as any) : null,
                createdBy: currentUser || null,
            });

            return criteriaRepo.save(criteria);
        });
    }

    async updateCriteria(id: string, dto: UpdateCompetitionCriteriaDto, user: any): Promise<CompetitionCriteria> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const crit = await repo.findOne({ where: { id }, relations: { sport: true } });
        if (!crit) throw new NotFoundException('Competition criteria not found');

        await this.validateSportAccess(user, crit.sport?.id || dto.sportId || '');

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const criteriaRepo = this.competitionCriteriaRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            if (dto.name) crit.name = dto.name;
            if (dto.competitionTypeId) crit.competitionType = { id: dto.competitionTypeId } as any;
            if (dto.sportId) crit.sport = { id: dto.sportId } as any;
            if (dto.competitionLevelId !== undefined) {
                crit.competitionLevel = dto.competitionLevelId ? ({ id: dto.competitionLevelId } as any) : null;
            }
            if (dto.competitionCategoryId !== undefined) {
                crit.competitionCategory = dto.competitionCategoryId ? ({ id: dto.competitionCategoryId } as any) : null;
            }
            if (dto.year) crit.year = dto.year;
            if (dto.month !== undefined) crit.month = dto.month ?? null;
            if (dto.startDate !== undefined) crit.startDate = dto.startDate ? new Date(dto.startDate) : null;
            if (dto.endDate !== undefined) crit.endDate = dto.endDate ? new Date(dto.endDate) : null;
            if (dto.location !== undefined) crit.location = dto.location ?? null;
            if (dto.description !== undefined) crit.description = dto.description ?? null;
            if (dto.isActive !== undefined) crit.isActive = dto.isActive;

            crit.updatedBy = currentUser || null;
            return criteriaRepo.save(crit);
        });
    }

    async deleteCriteria(id: string, user: any): Promise<{ message: string }> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const crit = await repo.findOne({ where: { id }, relations: { sport: true } });
        if (!crit) throw new NotFoundException('Competition criteria not found');

        await this.validateSportAccess(user, crit.sport?.id || '');
        await repo.softDelete(id);
        return { message: 'Competition criteria removed' };
    }

    // =========================================================================
    // 3. ATHLETE COMPETITION PARTICIPATIONS
    // =========================================================================

    async findAll(
        paginationDto: PaginationDto,
        filters?: {
            athleteProfileId?: string;
            sportId?: string;
            reviewStatus?: ReviewStatus;
            year?: number;
            competitionTypeId?: string;
        },
    ): Promise<PaginatedResultDto<Competition>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.competitionRepository.getRepository();
        const query = repo.createQueryBuilder('comp')
            .leftJoinAndSelect('comp.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('athleteProfile.user', 'athleteUser')
            .leftJoinAndSelect('comp.sport', 'sport')
            .leftJoinAndSelect('comp.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('comp.competitionType', 'competitionType')
            .leftJoinAndSelect('comp.competitionLevel', 'competitionLevel')
            .leftJoinAndSelect('comp.competitionCategory', 'competitionCategory')
            .leftJoinAndSelect('comp.reviewedBy', 'reviewedBy')
            .leftJoinAndSelect('comp.achievements', 'achievements')
            .where('comp.deletedAt IS NULL');

        if (filters?.athleteProfileId) {
            query.andWhere('comp.athlete_profile_id = :athleteProfileId', { athleteProfileId: filters.athleteProfileId });
        }
        if (filters?.sportId) {
            query.andWhere('comp.sport_id = :sportId', { sportId: filters.sportId });
        }
        if (filters?.reviewStatus) {
            query.andWhere('comp.reviewStatus = :reviewStatus', { reviewStatus: filters.reviewStatus });
        }
        if (filters?.year) {
            query.andWhere('comp.year = :year', { year: filters.year });
        }
        if (filters?.competitionTypeId) {
            query.andWhere('(comp.competition_type_id = :typeId OR competitionCriteria.competition_type_id = :typeId)', {
                typeId: filters.competitionTypeId,
            });
        }
        if (search) {
            query.andWhere(
                '(comp.name ILIKE :search OR comp.location ILIKE :search OR athleteProfile.firstName ILIKE :search OR athleteProfile.lastName ILIKE :search)',
                { search: `%${search}%` },
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('comp.year', 'DESC')
            .addOrderBy('comp.month', 'DESC')
            .addOrderBy('comp.createdAt', 'DESC')
            .getManyAndCount();

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<Competition> {
        const repo = this.competitionRepository.getRepository();
        const comp = await repo.findOne({
            where: { id },
            relations: {
                athleteProfile: { user: true },
                sport: true,
                competitionCriteria: { competitionType: true },
                competitionType: true,
                competitionLevel: true,
                competitionCategory: true,
                reviewedBy: true,
                achievements: true,
            },
        });

        if (!comp) throw new NotFoundException('Competition record not found');
        return comp;
    }

    async findPendingReviewForUser(user: any): Promise<Competition[]> {
        if (user.role === UserRole.SPORTS_ADMIN) {
            return this.competitionRepository.findPendingReview();
        }
        const sportIds = await this.getUserAssignedSportIds(user);
        if (sportIds.length === 0) return [];
        return this.competitionRepository.findPendingReview(sportIds);
    }

    async createCompetition(dto: CreateCompetitionDto, user: any): Promise<Competition> {
        let athleteProfileId = dto.athleteProfileId;

        if (user.role === UserRole.ATHLETE) {
            const athleteProfile = await this.athleteProfileRepository.findOne({ user: { id: user.id } } as any);
            if (!athleteProfile) throw new NotFoundException('Athlete profile not found for current user');
            athleteProfileId = athleteProfile.id;
        } else if (!athleteProfileId) {
            throw new BadRequestException('athleteProfileId is required when creating a record on behalf of an athlete');
        }

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.competitionRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const criteriaRepo = this.competitionCriteriaRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            let criteria: CompetitionCriteria | null = null;
            let competitionTypeId = dto.competitionTypeId;
            let competitionLevelId = dto.competitionLevelId;
            let competitionCategoryId = dto.competitionCategoryId;
            let year = dto.year || (dto.eventDate ? new Date(dto.eventDate).getFullYear() : new Date().getFullYear());
            let month = dto.month || (dto.eventDate ? new Date(dto.eventDate).getMonth() + 1 : null);
            let location = dto.location;

            if (dto.competitionCriteriaId) {
                criteria = await criteriaRepo.findOne({
                    where: { id: dto.competitionCriteriaId },
                    relations: { competitionType: true, competitionLevel: true, competitionCategory: true },
                });
                if (criteria) {
                    competitionTypeId = competitionTypeId || criteria.competitionType?.id;
                    competitionLevelId = competitionLevelId || criteria.competitionLevel?.id;
                    competitionCategoryId = competitionCategoryId || criteria.competitionCategory?.id;
                    year = year || criteria.year;
                    month = month || criteria.month;
                    location = location || criteria.location || undefined;
                }
            }

            const isAuthorizedReviewer = user.role === UserRole.COACH || user.role === UserRole.SPORTS_ADMIN || user.isCaptain;
            if (isAuthorizedReviewer) {
                await this.validateSportAccess(user, dto.sportId);
            }

            const comp = repo.create({
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: dto.sportId } as any,
                competitionCriteria: criteria ? ({ id: criteria.id } as any) : null,
                competitionType: competitionTypeId ? ({ id: competitionTypeId } as any) : null,
                competitionLevel: competitionLevelId ? ({ id: competitionLevelId } as any) : null,
                competitionCategory: competitionCategoryId ? ({ id: competitionCategoryId } as any) : null,
                name: dto.name,
                year,
                month,
                eventDate: dto.eventDate ? new Date(dto.eventDate) : null,
                location: location || null,
                resultPosition: dto.resultPosition || null,
                resultTimeScore: dto.resultTimeScore || null,
                description: dto.description || null,
                reviewStatus: isAuthorizedReviewer ? ReviewStatus.APPROVED : ReviewStatus.PENDING,
                reviewedBy: isAuthorizedReviewer ? (currentUser || null) : null,
                reviewedAt: isAuthorizedReviewer ? new Date() : null,
                createdBy: currentUser || null,
            });

            return repo.save(comp);
        });
    }

    async updateCompetition(id: string, dto: UpdateCompetitionDto, user: any): Promise<Competition> {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.competitionRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            const comp = await repo.findOne({
                where: { id },
                relations: { athleteProfile: { user: true }, sport: true },
            });
            if (!comp) throw new NotFoundException('Competition record not found');

            // Access check: athlete can only update their own pending or returned records
            if (user.role === UserRole.ATHLETE) {
                if (comp.athleteProfile?.user?.id !== user.id) {
                    throw new ForbiddenException('You can only update your own competition records');
                }
                if (comp.reviewStatus === ReviewStatus.APPROVED) {
                    throw new ForbiddenException('Approved competition records cannot be modified directly');
                }
                comp.reviewStatus = ReviewStatus.PENDING;
            }

            if (dto.sportId) comp.sport = { id: dto.sportId } as any;
            if (dto.competitionCriteriaId !== undefined) {
                comp.competitionCriteria = dto.competitionCriteriaId ? ({ id: dto.competitionCriteriaId } as any) : null;
            }
            if (dto.competitionTypeId !== undefined) {
                comp.competitionType = dto.competitionTypeId ? ({ id: dto.competitionTypeId } as any) : null;
            }
            if (dto.competitionLevelId !== undefined) {
                comp.competitionLevel = dto.competitionLevelId ? ({ id: dto.competitionLevelId } as any) : null;
            }
            if (dto.competitionCategoryId !== undefined) {
                comp.competitionCategory = dto.competitionCategoryId ? ({ id: dto.competitionCategoryId } as any) : null;
            }
            if (dto.name) comp.name = dto.name;
            if (dto.year !== undefined) comp.year = dto.year;
            if (dto.month !== undefined) comp.month = dto.month;
            if (dto.eventDate !== undefined) comp.eventDate = dto.eventDate ? new Date(dto.eventDate) : null;
            if (dto.location !== undefined) comp.location = dto.location;
            if (dto.resultPosition !== undefined) comp.resultPosition = dto.resultPosition;
            if (dto.resultTimeScore !== undefined) comp.resultTimeScore = dto.resultTimeScore;
            if (dto.description !== undefined) comp.description = dto.description;

            comp.updatedBy = currentUser || null;
            return repo.save(comp);
        });
    }

    async reviewCompetition(id: string, status: ReviewStatus, comments: string | undefined, reviewerUser: any): Promise<Competition> {
        const repo = this.competitionRepository.getRepository();
        const comp = await repo.findOne({
            where: { id },
            relations: { sport: true },
        });
        if (!comp) throw new NotFoundException('Competition record not found');

        await this.validateSportAccess(reviewerUser, comp.sport?.id || '');

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const compRepo = this.competitionRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const reviewer = await userRepo.findOne({ where: { id: reviewerUser.id } });

            comp.reviewStatus = status;
            comp.reviewComments = comments || null;
            comp.reviewedBy = reviewer || null;
            comp.reviewedAt = new Date();

            return compRepo.save(comp);
        });
    }

    async softDeleteCompetition(id: string, user: any): Promise<{ message: string }> {
        const repo = this.competitionRepository.getRepository();
        const comp = await repo.findOne({
            where: { id },
            relations: { athleteProfile: { user: true }, sport: true },
        });
        if (!comp) throw new NotFoundException('Competition record not found');

        if (user.role === UserRole.ATHLETE && comp.athleteProfile?.user?.id !== user.id) {
            throw new ForbiddenException('You cannot delete this record');
        }
        if (user.role === UserRole.COACH || user.isCaptain) {
            await this.validateSportAccess(user, comp.sport?.id || '');
        }

        await repo.softDelete(id);
        return { message: 'Competition record deleted' };
    }

    // =========================================================================
    // 4. PERFORMANCE TRACKING & MULTI-DIMENSIONAL AGGREGATION
    // =========================================================================

    async getAthletePerformance(athleteProfileId: string, requestUser?: any): Promise<any> {
        if (requestUser) {
            if (requestUser.role === UserRole.ATHLETE) {
                const athleteProfile = await this.athleteProfileRepository.findOne({ user: { id: requestUser.id } } as any);
                if (athleteProfile?.id !== athleteProfileId) {
                    throw new ForbiddenException('You can only view your own performance dashboard');
                }
            } else if (requestUser.role === UserRole.COACH || requestUser.isCaptain) {
                const athlete = await this.athleteProfileRepository.findById(athleteProfileId, ['athleteSports', 'athleteSports.sport']);
                const assignedSports = await this.getUserAssignedSportIds(requestUser);
                const athleteSports = athlete?.athleteSports?.map((as) => as.sport?.id) || [];
                const hasSharedSport = athleteSports.some((sId) => sId && assignedSports.includes(sId));
                if (!hasSharedSport && requestUser.role !== UserRole.SPORTS_ADMIN) {
                    throw new ForbiddenException('This athlete is not in your assigned sport');
                }
            }
        }

        const competitions = await this.competitionRepository.findByAthleteProfile(athleteProfileId);
        const achievements = await this.achievementRepository.findByAthleteProfile(athleteProfileId);

        return this.calculatePerformanceMetrics(competitions, achievements);
    }

    async getPublicAthletePerformance(athleteProfileId: string): Promise<any> {
        const competitions = await this.competitionRepository.findByAthleteProfile(athleteProfileId, ReviewStatus.APPROVED);
        const achievements = await this.achievementRepository.findByAthleteProfile(athleteProfileId, ReviewStatus.APPROVED);

        return this.calculatePerformanceMetrics(competitions, achievements);
    }

    private calculatePerformanceMetrics(competitions: Competition[], achievements: any[]): any {
        const approvedAchievements = achievements.filter((a) => a.reviewStatus === ReviewStatus.APPROVED);
        const goldCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'gold').length;
        const silverCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'silver').length;
        const bronzeCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'bronze').length;
        const participationCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'participated').length;
        const totalMedals = goldCount + silverCount + bronzeCount;
        const totalCompetitions = competitions.length;
        const podiumRate = totalCompetitions > 0 ? Math.round((totalMedals / totalCompetitions) * 100) : 0;

        // Group by Competition Type
        const byTypeMap = new Map<string, any>();
        competitions.forEach((comp) => {
            const typeName = comp.competitionType?.name || comp.competitionCriteria?.competitionType?.name || 'Other';
            const typeCode = comp.competitionType?.code || comp.competitionCriteria?.competitionType?.code || 'OTHER';
            if (!byTypeMap.has(typeCode)) {
                byTypeMap.set(typeCode, {
                    code: typeCode,
                    name: typeName,
                    count: 0,
                    gold: 0,
                    silver: 0,
                    bronze: 0,
                });
            }
            const item = byTypeMap.get(typeCode);
            item.count += 1;
        });

        approvedAchievements.forEach((ach) => {
            const typeCode = ach.competitionCriteria?.competitionType?.code || ach.competition?.competitionType?.code || 'OTHER';
            if (byTypeMap.has(typeCode)) {
                const item = byTypeMap.get(typeCode);
                if (ach.medalResult === 'gold') item.gold += 1;
                if (ach.medalResult === 'silver') item.silver += 1;
                if (ach.medalResult === 'bronze') item.bronze += 1;
            }
        });

        // Group by Sport
        const bySportMap = new Map<string, any>();
        competitions.forEach((comp) => {
            const sportId = comp.sport?.id || 'unknown';
            const sportName = comp.sport?.name || 'General';
            if (!bySportMap.has(sportId)) {
                bySportMap.set(sportId, {
                    id: sportId,
                    name: sportName,
                    count: 0,
                    gold: 0,
                    silver: 0,
                    bronze: 0,
                });
            }
            bySportMap.get(sportId).count += 1;
        });

        approvedAchievements.forEach((ach) => {
            const sportId = ach.sport?.id || ach.competition?.sport?.id || 'unknown';
            if (bySportMap.has(sportId)) {
                const item = bySportMap.get(sportId);
                if (ach.medalResult === 'gold') item.gold += 1;
                if (ach.medalResult === 'silver') item.silver += 1;
                if (ach.medalResult === 'bronze') item.bronze += 1;
            }
        });

        // Group by Year
        const byYearMap = new Map<number, any>();
        competitions.forEach((comp) => {
            const year = comp.year || (comp.eventDate ? new Date(comp.eventDate).getFullYear() : new Date().getFullYear());
            if (!byYearMap.has(year)) {
                byYearMap.set(year, {
                    year,
                    count: 0,
                    gold: 0,
                    silver: 0,
                    bronze: 0,
                });
            }
            byYearMap.get(year).count += 1;
        });

        approvedAchievements.forEach((ach) => {
            const year = ach.year || (ach.dateAwarded ? new Date(ach.dateAwarded).getFullYear() : new Date().getFullYear());
            if (byYearMap.has(year)) {
                const item = byYearMap.get(year);
                if (ach.medalResult === 'gold') item.gold += 1;
                if (ach.medalResult === 'silver') item.silver += 1;
                if (ach.medalResult === 'bronze') item.bronze += 1;
            }
        });

        return {
            summary: {
                totalCompetitions,
                totalAchievements: achievements.length,
                totalApprovedAchievements: approvedAchievements.length,
                totalMedals,
                goldCount,
                silverCount,
                bronzeCount,
                participationCount,
                podiumRate,
            },
            byCompetitionType: Array.from(byTypeMap.values()),
            bySport: Array.from(bySportMap.values()),
            byYear: Array.from(byYearMap.values()).sort((a, b) => b.year - a.year),
            competitions,
            achievements,
        };
    }
}
