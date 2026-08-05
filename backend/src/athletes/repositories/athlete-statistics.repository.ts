import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { AthleteStatistics } from '../entities/athlete-statistics.entity';

@Injectable()
export class AthleteStatisticsRepository extends BaseRepository<AthleteStatistics> {
    constructor(
        @InjectRepository(AthleteStatistics)
        repository: Repository<AthleteStatistics>,
    ) {
        super(repository);
    }

    /**
     * Find statistics by athlete profile ID
     */
    async findByAthleteProfile(athleteProfileId: string, relations?: string[]): Promise<AthleteStatistics | null> {
        const qb = this.repository
            .createQueryBuilder('stats')
            .leftJoin('stats.athleteProfile', 'profile')
            .where('profile.id = :athleteProfileId', { athleteProfileId });

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`stats.${relation}`, relation);
            });
        }

        return qb.getOne();
    }

    /**
     * Find top athletes by total points
     */
    async findTopByPoints(limit: number = 10, relations?: string[]): Promise<AthleteStatistics[]> {
        return this.repository.find({
            order: { totalPoints: 'DESC' },
            take: limit,
            relations: relations as any,
        });
    }

    /**
     * Find top athletes by competitions count
     */
    async findTopByCompetitions(limit: number = 10, relations?: string[]): Promise<AthleteStatistics[]> {
        return this.repository.find({
            order: { competitionsCount: 'DESC' },
            take: limit,
            relations: relations as any,
        });
    }

    /**
     * Find top athletes by achievements count
     */
    async findTopByAchievements(limit: number = 10, relations?: string[]): Promise<AthleteStatistics[]> {
        return this.repository.find({
            order: { achievementsCount: 'DESC' },
            take: limit,
            relations: relations as any,
        });
    }

    /**
     * Find athletes with at least a minimum points total
     */
    async findByMinimumPoints(minPoints: number, relations?: string[]): Promise<AthleteStatistics[]> {
        const qb = this.repository
            .createQueryBuilder('stats')
            .where('stats.totalPoints >= :minPoints', { minPoints })
            .orderBy('stats.totalPoints', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`stats.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Atomically increment competitions count.
     *
     * Uses QueryBuilder instead of repository.increment() because TypeORM's
     * increment() does not accept nested relation objects as a condition — it
     * only supports flat column-to-value maps. The QueryBuilder WHERE clause
     * targets the FK column directly, which is safe and efficient.
     */
    async incrementCompetitionsCount(athleteProfileId: string, increment: number = 1): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ competitionsCount: () => `"competitions_count" + ${Math.floor(increment)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Atomically increment achievements count.
     */
    async incrementAchievementsCount(athleteProfileId: string, increment: number = 1): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ achievementsCount: () => `"achievements_count" + ${Math.floor(increment)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Atomically increment gold medals count.
     */
    async incrementGoldMedals(athleteProfileId: string, increment: number = 1): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ goldMedals: () => `"gold_medals" + ${Math.floor(increment)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Atomically increment silver medals count.
     */
    async incrementSilverMedals(athleteProfileId: string, increment: number = 1): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ silverMedals: () => `"silver_medals" + ${Math.floor(increment)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Atomically increment bronze medals count.
     */
    async incrementBronzeMedals(athleteProfileId: string, increment: number = 1): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ bronzeMedals: () => `"bronze_medals" + ${Math.floor(increment)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Atomically increment championships won count.
     */
    async incrementChampionshipsWon(athleteProfileId: string, increment: number = 1): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ championshipsWon: () => `"championships_won" + ${Math.floor(increment)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Atomically add points to total points.
     */
    async incrementTotalPoints(athleteProfileId: string, points: number): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ totalPoints: () => `"total_points" + ${Math.floor(points)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Atomically increment captaincy count.
     */
    async incrementCaptaincyCount(athleteProfileId: string, increment: number = 1): Promise<void> {
        await this.repository
            .createQueryBuilder()
            .update(AthleteStatistics)
            .set({ captaincyCount: () => `"captaincy_count" + ${Math.floor(increment)}` })
            .where('"athlete_profile_id" = :athleteProfileId', { athleteProfileId })
            .execute();
    }

    /**
     * Find athletes with no competitions recorded
     */
    async findAthletesWithNoCompetitions(relations?: string[]): Promise<AthleteStatistics[]> {
        return this.findAll({
            where: { competitionsCount: 0 } as any,
            relations: relations as any,
        });
    }

    /**
     * Find athletes with at least one medal (gold, silver, or bronze)
     */
    async findAthletesWithMedals(relations?: string[]): Promise<AthleteStatistics[]> {
        const qb = this.repository
            .createQueryBuilder('stats')
            .where('stats.goldMedals > 0 OR stats.silverMedals > 0 OR stats.bronzeMedals > 0')
            .orderBy('stats.goldMedals', 'DESC')
            .addOrderBy('stats.silverMedals', 'DESC')
            .addOrderBy('stats.bronzeMedals', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`stats.${relation}`, relation);
            });
        }

        return qb.getMany();
    }
}
