import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { CompetitionCategory } from '../entities/competition-category.entity';

@Injectable()
export class CompetitionCategoryRepository extends BaseRepository<CompetitionCategory> {
    constructor(
        @InjectRepository(CompetitionCategory)
        repository: Repository<CompetitionCategory>,
    ) {
        super(repository);
    }

    /**
     * Find competition category by name
     */
    async findByName(name: string, relations?: string[]): Promise<CompetitionCategory | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Find active competition categories
     */
    async findActive(relations?: string[]): Promise<CompetitionCategory[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Find inactive competition categories
     */
    async findInactive(relations?: string[]): Promise<CompetitionCategory[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Search competition categories by name
     */
    async search(searchTerm: string, limit: number = 20): Promise<CompetitionCategory[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('category')
            .where('LOWER(category.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(category.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('category.name', 'ASC')
            .getMany();
    }

    /**
     * Check if competition category name exists
     */
    async existsByName(name: string): Promise<boolean> {
        return this.exists({ name } as any);
    }

    /**
     * Count active competition categories
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count competitions for a category
     */
    async countCompetitions(competitionCategoryId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('category')
            .leftJoin('category.competitions', 'competition')
            .where('category.id = :competitionCategoryId', { competitionCategoryId })
            .getCount();
    }
}
