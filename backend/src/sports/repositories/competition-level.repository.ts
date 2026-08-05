import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { CompetitionLevel } from '../entities/competition-level.entity';

@Injectable()
export class CompetitionLevelRepository extends BaseRepository<CompetitionLevel> {
    constructor(
        @InjectRepository(CompetitionLevel)
        repository: Repository<CompetitionLevel>,
    ) {
        super(repository);
    }

    /**
     * Find competition level by name
     */
    async findByName(name: string, relations?: string[]): Promise<CompetitionLevel | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Find active competition levels
     */
    async findActive(relations?: string[]): Promise<CompetitionLevel[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Find inactive competition levels
     */
    async findInactive(relations?: string[]): Promise<CompetitionLevel[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Search competition levels by name
     */
    async search(searchTerm: string, limit: number = 20): Promise<CompetitionLevel[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('level')
            .where('LOWER(level.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(level.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('level.name', 'ASC')
            .getMany();
    }

    /**
     * Check if competition level name exists
     */
    async existsByName(name: string): Promise<boolean> {
        return this.exists({ name } as any);
    }

    /**
     * Count active competition levels
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count competitions for a level
     */
    async countCompetitions(competitionLevelId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('level')
            .leftJoin('level.competitions', 'competition')
            .where('level.id = :competitionLevelId', { competitionLevelId })
            .getCount();
    }
}
