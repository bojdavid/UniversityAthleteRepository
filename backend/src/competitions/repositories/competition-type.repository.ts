import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { CompetitionType } from '../entities/competition-type.entity';

@Injectable()
export class CompetitionTypeRepository extends BaseRepository<CompetitionType> {
    constructor(
        @InjectRepository(CompetitionType)
        repository: Repository<CompetitionType>,
    ) {
        super(repository);
    }

    async findByCode(code: string): Promise<CompetitionType | null> {
        return this.findOne({ code: code.toUpperCase() } as any);
    }

    async findActive(): Promise<CompetitionType[]> {
        return this.findAll({
            where: { isActive: true },
            order: { name: 'ASC' } as any,
        });
    }
}
