import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Achievement } from '../entities/achievement.entity';
import { ReviewStatus } from '../../common/entities/base.entity';

@Injectable()
export class AchievementRepository extends BaseRepository<Achievement> {
    constructor(
        @InjectRepository(Achievement)
        repository: Repository<Achievement>,
    ) {
        super(repository);
    }

    /**
     * Find achievements by athlete profile
     */
    async findByAthleteProfile(athleteProfileId: string, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { athleteProfile: { id: athleteProfileId } } as any,
            relations: relations as any,
            order: { dateAwarded: 'DESC' } as any,
        });
    }

    /**
     * Find achievements by competition
     */
    async findByCompetition(competitionId: string, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { competition: { id: competitionId } } as any,
            relations: relations as any,
        });
    }

    /**
     * Find achievements by achievement type
     */
    async findByAchievementType(achievementTypeId: string, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { achievementType: { id: achievementTypeId } } as any,
            relations: relations as any,
            order: { dateAwarded: 'DESC' } as any,
        });
    }

    /**
     * Find achievements by review status
     */
    async findByReviewStatus(status: ReviewStatus, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { reviewStatus: status },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find approved achievements
     */
    async findApproved(relations?: string[]): Promise<Achievement[]> {
        return this.findByReviewStatus(ReviewStatus.APPROVED, relations);
    }

    /**
     * Find pending achievements
     */
    async findPendingReview(relations?: string[]): Promise<Achievement[]> {
        return this.findByReviewStatus(ReviewStatus.PENDING, relations);
    }

    /**
     * Find rejected achievements
     */
    async findRejected(relations?: string[]): Promise<Achievement[]> {
        return this.findByReviewStatus(ReviewStatus.REJECTED, relations);
    }

    /**
     * Find achievements reviewed by user
     */
    async findByReviewer(reviewerId: string, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { reviewedBy: { id: reviewerId } } as any,
            relations: relations as any,
            order: { reviewedAt: 'DESC' } as any,
        });
    }

    /**
     * Find achievements by date range
     */
    async findByDateRange(startDate: Date, endDate: Date, relations?: string[]): Promise<Achievement[]> {
        const qb = this.repository
            .createQueryBuilder('achievement')
            .where('achievement.dateAwarded >= :startDate', { startDate })
            .andWhere('achievement.dateAwarded <= :endDate', { endDate })
            .orderBy('achievement.dateAwarded', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`achievement.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find achievements by category
     */
    async findByCategory(category: string, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { category } as any,
            relations: relations as any,
            order: { dateAwarded: 'DESC' } as any,
        });
    }

    /**
     * Find achievements by issuer
     */
    async findByIssuer(issuer: string, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { issuer } as any,
            relations: relations as any,
            order: { dateAwarded: 'DESC' } as any,
        });
    }

    /**
     * Search achievements by title
     */
    async search(searchTerm: string, limit: number = 20): Promise<Achievement[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('achievement')
            .where('LOWER(achievement.title) LIKE :pattern', { pattern })
            .orWhere('LOWER(achievement.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('achievement.dateAwarded', 'DESC')
            .getMany();
    }

    /**
     * Count achievements by athlete
     */
    async countByAthleteProfile(athleteProfileId: string): Promise<number> {
        return this.count({ athleteProfile: { id: athleteProfileId } } as any);
    }

    /**
     * Count approved achievements by athlete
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
     * Count achievements by review status
     */
    async countByReviewStatus(status: ReviewStatus): Promise<number> {
        return this.count({ reviewStatus: status });
    }

    /**
     * Find recent achievements
     */
    async findRecent(limit: number = 10, relations?: string[]): Promise<Achievement[]> {
        return this.repository.find({
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }

    /**
     * Find achievements created by user
     */
    async findByCreator(creatorId: string, relations?: string[]): Promise<Achievement[]> {
        return this.findAll({
            where: { createdBy: { id: creatorId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }
}
