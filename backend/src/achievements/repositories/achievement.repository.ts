import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Achievement, MedalResult } from '../entities/achievement.entity';
import { ReviewStatus } from '../../common/entities/base.entity';

@Injectable()
export class AchievementRepository extends BaseRepository<Achievement> {
    constructor(
        @InjectRepository(Achievement)
        repository: Repository<Achievement>,
    ) {
        super(repository);
    }

    async findByAthleteProfile(athleteProfileId: string, status?: ReviewStatus): Promise<Achievement[]> {
        const qb = this.repository.createQueryBuilder('ach')
            .leftJoinAndSelect('ach.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('ach.competition', 'competition')
            .leftJoinAndSelect('ach.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('competitionCriteria.competitionType', 'competitionType')
            .leftJoinAndSelect('ach.sport', 'sport')
            .leftJoinAndSelect('ach.achievementType', 'achievementType')
            .leftJoinAndSelect('ach.reviewedBy', 'reviewedBy')
            .where('ach.athlete_profile_id = :athleteProfileId', { athleteProfileId })
            .andWhere('ach.deletedAt IS NULL');

        if (status) {
            qb.andWhere('ach.reviewStatus = :status', { status });
        }

        return qb.orderBy('ach.year', 'DESC')
            .addOrderBy('ach.month', 'DESC')
            .addOrderBy('ach.dateAwarded', 'DESC')
            .getMany();
    }

    async findBySport(sportId: string, status?: ReviewStatus): Promise<Achievement[]> {
        const qb = this.repository.createQueryBuilder('ach')
            .leftJoinAndSelect('ach.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('athleteProfile.user', 'athleteUser')
            .leftJoinAndSelect('ach.competition', 'competition')
            .leftJoinAndSelect('ach.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('ach.sport', 'sport')
            .leftJoinAndSelect('ach.achievementType', 'achievementType')
            .where('ach.sport_id = :sportId', { sportId })
            .andWhere('ach.deletedAt IS NULL');

        if (status) {
            qb.andWhere('ach.reviewStatus = :status', { status });
        }

        return qb.orderBy('ach.createdAt', 'DESC').getMany();
    }

    async findPendingReview(sportIds?: string[]): Promise<Achievement[]> {
        const qb = this.repository.createQueryBuilder('ach')
            .leftJoinAndSelect('ach.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('athleteProfile.user', 'athleteUser')
            .leftJoinAndSelect('ach.competition', 'competition')
            .leftJoinAndSelect('ach.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('competitionCriteria.competitionType', 'competitionType')
            .leftJoinAndSelect('ach.sport', 'sport')
            .leftJoinAndSelect('ach.achievementType', 'achievementType')
            .where('ach.reviewStatus = :status', { status: ReviewStatus.PENDING })
            .andWhere('ach.deletedAt IS NULL');

        if (sportIds && sportIds.length > 0) {
            qb.andWhere('ach.sport_id IN (:...sportIds)', { sportIds });
        }

        return qb.orderBy('ach.createdAt', 'ASC').getMany();
    }
}
