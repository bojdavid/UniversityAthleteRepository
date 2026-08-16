import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { AchievementType } from '../entities/achievement-type.entity';

@Injectable()
export class AchievementTypeRepository extends BaseRepository<AchievementType> {
    constructor(
        @InjectRepository(AchievementType)
        repository: Repository<AchievementType>,
    ) {
        super(repository);
    }

    async findActive(): Promise<AchievementType[]> {
        return this.findAll({
            where: { isActive: true },
            order: { name: 'ASC' } as any,
        });
    }
}
