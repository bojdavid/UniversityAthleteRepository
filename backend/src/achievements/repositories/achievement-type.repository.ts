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

    /**
     * Find achievement type by name
     */
    async findByName(name: string, relations?: string[]): Promise<AchievementType | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Find active achievement types
     */
    async findActive(relations?: string[]): Promise<AchievementType[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Find inactive achievement types
     */
    async findInactive(relations?: string[]): Promise<AchievementType[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Search achievement types by name
     */
    async search(searchTerm: string, limit: number = 20): Promise<AchievementType[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('type')
            .where('LOWER(type.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(type.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('type.name', 'ASC')
            .getMany();
    }

    /**
     * Check if achievement type name exists
     */
    async existsByName(name: string): Promise<boolean> {
        return this.exists({ name } as any);
    }

    /**
     * Count active achievement types
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count achievements for a type
     */
    async countAchievements(achievementTypeId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('type')
            .leftJoin('type.achievements', 'achievement')
            .where('type.id = :achievementTypeId', { achievementTypeId })
            .getCount();
    }
}
