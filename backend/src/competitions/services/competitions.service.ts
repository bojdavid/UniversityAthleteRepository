import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CompetitionRepository } from '../repositories/competition.repository';
import { CompetitionCriteriaRepository } from '../repositories/competition-criteria.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { SportAccessService } from '../../sports/services/sport-access.service';
import { CompetitionTypesService } from './competition-types.service';
import { CompetitionCriteriaService } from './competition-criteria.service';
import { CompetitionPerformanceService } from './competition-performance.service';
import { CreateCompetitionDto } from '../dto/create-competition.dto';
import { UpdateCompetitionDto } from '../dto/update-competition.dto';
import { ReviewStatus, UserRole } from '../../common/entities/base.entity';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { Competition } from '../entities/competition.entity';
import { CompetitionCriteria } from '../entities/competition-criteria.entity';

@Injectable()
export class CompetitionsService {
    constructor(
        private readonly competitionRepository: CompetitionRepository,
        private readonly competitionCriteriaRepository: CompetitionCriteriaRepository,
        private readonly userRepository: UserRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly sportAccessService: SportAccessService,
        private readonly competitionTypesService: CompetitionTypesService,
        private readonly competitionCriteriaService: CompetitionCriteriaService,
        private readonly competitionPerformanceService: CompetitionPerformanceService,
        private readonly dataSource: DataSource,
    ) {}

    // Delegations for Types, Criteria & Performance
    getCompetitionTypes = () => this.competitionTypesService.getCompetitionTypes();
    getAllCompetitionTypes = () => this.competitionTypesService.getAllCompetitionTypes();
    createCompetitionType = (dto: any) => this.competitionTypesService.createCompetitionType(dto);
    updateCompetitionType = (id: string, dto: any) => this.competitionTypesService.updateCompetitionType(id, dto);

    getCriteria = (query: any) => this.competitionCriteriaService.getCriteria(query);
    getCriteriaById = (id: string) => this.competitionCriteriaService.getCriteriaById(id);
    createCriteria = (dto: any, user: any) => this.competitionCriteriaService.createCriteria(dto, user);
    updateCriteria = (id: string, dto: any, user: any) => this.competitionCriteriaService.updateCriteria(id, dto, user);
    deleteCriteria = (id: string, user: any) => this.competitionCriteriaService.deleteCriteria(id, user);

    getAthletePerformance = (athleteProfileId: string, requestUser?: any) =>
        this.competitionPerformanceService.getAthletePerformance(athleteProfileId, requestUser);
    getPublicAthletePerformance = (athleteProfileId: string) =>
        this.competitionPerformanceService.getPublicAthletePerformance(athleteProfileId);

    // =========================================================================
    // ATHLETE COMPETITION PARTICIPATIONS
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
        const sportIds = await this.sportAccessService.getUserAssignedSportIds(user);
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
                await this.sportAccessService.validateSportAccess(user, dto.sportId);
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

        await this.sportAccessService.validateSportAccess(reviewerUser, comp.sport?.id || '');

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
            await this.sportAccessService.validateSportAccess(user, comp.sport?.id || '');
        }

        await repo.softDelete(id);
        return { message: 'Competition record deleted' };
    }
}
