import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { CompetitionCriteria } from '../entities/competition-criteria.entity';

@Injectable()
export class CompetitionCriteriaRepository extends BaseRepository<CompetitionCriteria> {
    constructor(
        @InjectRepository(CompetitionCriteria)
        repository: Repository<CompetitionCriteria>,
    ) {
        super(repository);
    }

    async findBySport(sportId: string, isActiveOnly: boolean = true): Promise<CompetitionCriteria[]> {
        const qb = this.repository.createQueryBuilder('crit')
            .leftJoinAndSelect('crit.competitionType', 'competitionType')
            .leftJoinAndSelect('crit.sport', 'sport')
            .leftJoinAndSelect('crit.competitionLevel', 'competitionLevel')
            .leftJoinAndSelect('crit.competitionCategory', 'competitionCategory')
            .where('crit.sport_id = :sportId', { sportId })
            .andWhere('crit.deletedAt IS NULL');

        if (isActiveOnly) {
            qb.andWhere('crit.isActive = true');
        }

        return qb.orderBy('crit.year', 'DESC').addOrderBy('crit.month', 'DESC').getMany();
    }

    async findActiveCriteria(sportId?: string, competitionTypeId?: string, year?: number): Promise<CompetitionCriteria[]> {
        const qb = this.repository.createQueryBuilder('crit')
            .leftJoinAndSelect('crit.competitionType', 'competitionType')
            .leftJoinAndSelect('crit.sport', 'sport')
            .leftJoinAndSelect('crit.competitionLevel', 'competitionLevel')
            .leftJoinAndSelect('crit.competitionCategory', 'competitionCategory')
            .where('crit.deletedAt IS NULL')
            .andWhere('crit.isActive = true');

        if (sportId) {
            qb.andWhere('crit.sport_id = :sportId', { sportId });
        }
        if (competitionTypeId) {
            qb.andWhere('crit.competition_type_id = :competitionTypeId', { competitionTypeId });
        }
        if (year) {
            qb.andWhere('crit.year = :year', { year });
        }

        return qb.orderBy('crit.year', 'DESC').addOrderBy('crit.name', 'ASC').getMany();
    }
}
