import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Competition } from '../entities/competition.entity';
import { ReviewStatus } from '../../common/entities/base.entity';

@Injectable()
export class CompetitionRepository extends BaseRepository<Competition> {
    constructor(
        @InjectRepository(Competition)
        repository: Repository<Competition>,
    ) {
        super(repository);
    }

    /**
     * Find competitions by athlete profile
     */
    async findByAthleteProfile(athleteProfileId: string, relations?: string[]): Promise<Competition[]> {
        return this.findAll({
            where: { athleteProfile: { id: athleteProfileId } } as any,
            relations: relations as any,
            order: { eventDate: 'DESC' } as any,
        });
    }

    /**
     * Find competitions by sport
     */
    async findBySport(sportId: string, relations?: string[]): Promise<Competition[]> {
        return this.findAll({
            where: { sport: { id: sportId } } as any,
            relations: relations as any,
            order: { eventDate: 'DESC' } as any,
        });
    }

    /**
     * Find competitions by competition level
     */
    async findByCompetitionLevel(competitionLevelId: string, relations?: string[]): Promise<Competition[]> {
        return this.findAll({
            where: { competitionLevel: { id: competitionLevelId } } as any,
            relations: relations as any,
            order: { eventDate: 'DESC' } as any,
        });
    }

    /**
     * Find competitions by competition category
     */
    async findByCompetitionCategory(competitionCategoryId: string, relations?: string[]): Promise<Competition[]> {
        return this.findAll({
            where: { competitionCategory: { id: competitionCategoryId } } as any,
            relations: relations as any,
            order: { eventDate: 'DESC' } as any,
        });
    }

    /**
     * Find competitions by review status
     */
    async findByReviewStatus(status: ReviewStatus, relations?: string[]): Promise<Competition[]> {
        return this.findAll({
            where: { reviewStatus: status },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find approved competitions
     */
    async findApproved(relations?: string[]): Promise<Competition[]> {
        return this.findByReviewStatus(ReviewStatus.APPROVED, relations);
    }

    /**
     * Find pending competitions
     */
    async findPendingReview(relations?: string[]): Promise<Competition[]> {
        return this.findByReviewStatus(ReviewStatus.PENDING, relations);
    }

    /**
     * Find rejected competitions
     */
    async findRejected(relations?: string[]): Promise<Competition[]> {
        return this.findByReviewStatus(ReviewStatus.REJECTED, relations);
    }

    /**
     * Find competitions by date range
     */
    async findByDateRange(startDate: Date, endDate: Date, relations?: string[]): Promise<Competition[]> {
        const qb = this.repository
            .createQueryBuilder('competition')
            .where('competition.eventDate >= :startDate', { startDate })
            .andWhere('competition.eventDate <= :endDate', { endDate })
            .orderBy('competition.eventDate', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`competition.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find competitions reviewed by user
     */
    async findByReviewer(reviewerId: string, relations?: string[]): Promise<Competition[]> {
        return this.findAll({
            where: { reviewedBy: { id: reviewerId } } as any,
            relations: relations as any,
            order: { reviewedAt: 'DESC' } as any,
        });
    }

    /**
     * Search competitions by name
     */
    async search(searchTerm: string, limit: number = 20): Promise<Competition[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('competition')
            .where('LOWER(competition.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(competition.location) LIKE :pattern', { pattern })
            .orWhere('LOWER(competition.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('competition.eventDate', 'DESC')
            .getMany();
    }

    /**
     * Find competitions by location
     */
    async findByLocation(location: string, relations?: string[]): Promise<Competition[]> {
        const pattern = `%${location.toLowerCase()}%`;
        
        const qb = this.repository
            .createQueryBuilder('competition')
            .where('LOWER(competition.location) LIKE :pattern', { pattern })
            .orderBy('competition.eventDate', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`competition.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find recent competitions
     */
    async findRecent(limit: number = 10, relations?: string[]): Promise<Competition[]> {
        return this.repository.find({
            relations: relations as any,
            order: { eventDate: 'DESC' },
            take: limit,
        });
    }

    /**
     * Find upcoming competitions
     */
    async findUpcoming(relations?: string[]): Promise<Competition[]> {
        const today = new Date();
        
        const qb = this.repository
            .createQueryBuilder('competition')
            .where('competition.eventDate >= :today', { today })
            .orderBy('competition.eventDate', 'ASC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`competition.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Count competitions by athlete
     */
    async countByAthleteProfile(athleteProfileId: string): Promise<number> {
        return this.count({ athleteProfile: { id: athleteProfileId } } as any);
    }

    /**
     * Count approved competitions by athlete
     */
    async countApprovedByAthleteProfile(athleteProfileId: string): Promise<number> {
        return this.repository.count({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                reviewStatus: ReviewStatus.APPROVED,
            },
        });
    }

    /**
     * Count competitions by sport
     */
    async countBySport(sportId: string): Promise<number> {
        return this.count({ sport: { id: sportId } } as any);
    }

    /**
     * Count competitions by review status
     */
    async countByReviewStatus(status: ReviewStatus): Promise<number> {
        return this.count({ reviewStatus: status });
    }

    /**
     * Find competitions created by user
     */
    async findByCreator(creatorId: string, relations?: string[]): Promise<Competition[]> {
        return this.findAll({
            where: { createdBy: { id: creatorId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find athlete's competitions by sport
     */
    async findByAthleteAndSport(athleteProfileId: string, sportId: string, relations?: string[]): Promise<Competition[]> {
        return this.repository.find({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
            },
            relations: relations as any,
            order: { eventDate: 'DESC' },
        });
    }
}
