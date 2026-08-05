import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Sport } from '../entities/sport.entity';

@Injectable()
export class SportRepository extends BaseRepository<Sport> {
    constructor(
        @InjectRepository(Sport)
        repository: Repository<Sport>,
    ) {
        super(repository);
    }

    /**
     * Find sport by name
     */
    async findByName(name: string, relations?: string[]): Promise<Sport | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Find active sports
     */
    async findActive(relations?: string[]): Promise<Sport[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Find inactive sports
     */
    async findInactive(relations?: string[]): Promise<Sport[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Search sports by name
     */
    async search(searchTerm: string, limit: number = 20): Promise<Sport[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('sport')
            .where('LOWER(sport.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(sport.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('sport.name', 'ASC')
            .getMany();
    }

    /**
     * Check if sport name exists
     */
    async existsByName(name: string): Promise<boolean> {
        return this.exists({ name } as any);
    }

    /**
     * Find all sports ordered by name
     */
    async findAllOrdered(relations?: string[]): Promise<Sport[]> {
        return this.findAll({
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Count active sports
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count athletes by sport
     */
    async countAthletes(sportId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('sport')
            .leftJoin('sport.athleteSports', 'athleteSport')
            .where('sport.id = :sportId', { sportId })
            .andWhere('athleteSport.leftAt IS NULL')
            .getCount();
    }

    /**
     * Count coaches by sport
     */
    async countCoaches(sportId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('sport')
            .leftJoin('sport.coachSports', 'coachSport')
            .where('sport.id = :sportId', { sportId })
            .andWhere('coachSport.removedAt IS NULL')
            .getCount();
    }

    /**
     * Count competitions by sport
     */
    async countCompetitions(sportId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('sport')
            .leftJoin('sport.competitions', 'competition')
            .where('sport.id = :sportId', { sportId })
            .getCount();
    }

    /**
     * Count registration forms by sport
     */
    async countRegistrationForms(sportId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('sport')
            .leftJoin('sport.registrationForms', 'form')
            .where('sport.id = :sportId', { sportId })
            .getCount();
    }

    /**
     * Get sport statistics
     */
    async getSportStats(sportId: string): Promise<{
        athleteCount: number;
        coachCount: number;
        competitionCount: number;
        formCount: number;
    }> {
        const [athleteCount, coachCount, competitionCount, formCount] = await Promise.all([
            this.countAthletes(sportId),
            this.countCoaches(sportId),
            this.countCompetitions(sportId),
            this.countRegistrationForms(sportId),
        ]);

        return {
            athleteCount,
            coachCount,
            competitionCount,
            formCount,
        };
    }
}
