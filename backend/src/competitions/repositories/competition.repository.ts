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
     * Find competitions by athlete profile with full relations
     */
    async findByAthleteProfile(athleteProfileId: string, status?: ReviewStatus): Promise<Competition[]> {
        const qb = this.repository.createQueryBuilder('comp')
            .leftJoinAndSelect('comp.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('comp.sport', 'sport')
            .leftJoinAndSelect('comp.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('comp.competitionType', 'competitionType')
            .leftJoinAndSelect('comp.competitionLevel', 'competitionLevel')
            .leftJoinAndSelect('comp.competitionCategory', 'competitionCategory')
            .leftJoinAndSelect('comp.reviewedBy', 'reviewedBy')
            .leftJoinAndSelect('comp.achievements', 'achievements')
            .where('comp.athlete_profile_id = :athleteProfileId', { athleteProfileId })
            .andWhere('comp.deletedAt IS NULL');

        if (status) {
            qb.andWhere('comp.reviewStatus = :status', { status });
        }

        return qb.orderBy('comp.year', 'DESC')
            .addOrderBy('comp.month', 'DESC')
            .addOrderBy('comp.eventDate', 'DESC')
            .getMany();
    }

    /**
     * Find competitions by sport
     */
    async findBySport(sportId: string, status?: ReviewStatus): Promise<Competition[]> {
        const qb = this.repository.createQueryBuilder('comp')
            .leftJoinAndSelect('comp.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('comp.sport', 'sport')
            .leftJoinAndSelect('comp.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('comp.competitionType', 'competitionType')
            .where('comp.sport_id = :sportId', { sportId })
            .andWhere('comp.deletedAt IS NULL');

        if (status) {
            qb.andWhere('comp.reviewStatus = :status', { status });
        }

        return qb.orderBy('comp.year', 'DESC').getMany();
    }

    /**
     * Find pending competitions for review by sport (or all sports if sports admin)
     */
    async findPendingReview(sportIds?: string[]): Promise<Competition[]> {
        const qb = this.repository.createQueryBuilder('comp')
            .leftJoinAndSelect('comp.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('athleteProfile.user', 'athleteUser')
            .leftJoinAndSelect('comp.sport', 'sport')
            .leftJoinAndSelect('comp.competitionCriteria', 'competitionCriteria')
            .leftJoinAndSelect('comp.competitionType', 'competitionType')
            .leftJoinAndSelect('comp.competitionLevel', 'competitionLevel')
            .leftJoinAndSelect('comp.competitionCategory', 'competitionCategory')
            .where('comp.reviewStatus = :status', { status: ReviewStatus.PENDING })
            .andWhere('comp.deletedAt IS NULL');

        if (sportIds && sportIds.length > 0) {
            qb.andWhere('comp.sport_id IN (:...sportIds)', { sportIds });
        }

        return qb.orderBy('comp.createdAt', 'ASC').getMany();
    }
}
