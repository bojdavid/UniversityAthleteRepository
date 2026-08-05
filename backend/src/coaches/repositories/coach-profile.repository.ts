import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { CoachProfile } from '../entities/coach-profile.entity';

@Injectable()
export class CoachProfileRepository extends BaseRepository<CoachProfile> {
    constructor(
        @InjectRepository(CoachProfile)
        repository: Repository<CoachProfile>,
    ) {
        super(repository);
    }

    /**
     * Find coach by staff ID
     */
    async findByStaffId(staffId: string, relations?: string[]): Promise<CoachProfile | null> {
        return this.findOne({ staffId } as any, relations);
    }

    /**
     * Find active coaches
     */
    async findActive(relations?: string[]): Promise<CoachProfile[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { firstName: 'ASC' } as any,
        });
    }

    /**
     * Find inactive coaches
     */
    async findInactive(relations?: string[]): Promise<CoachProfile[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { firstName: 'ASC' } as any,
        });
    }

    /**
     * Find coaches by sport
     */
    async findBySport(sportId: string, relations?: string[]): Promise<CoachProfile[]> {
        return this.repository
            .createQueryBuilder('coach')
            .leftJoinAndSelect('coach.coachSports', 'coachSport')
            .leftJoinAndSelect('coachSport.sport', 'sport')
            .where('sport.id = :sportId', { sportId })
            .andWhere('coachSport.removedAt IS NULL')
            .orderBy('coach.firstName', 'ASC')
            .getMany();
    }

    /**
     * Search coaches by name or staff ID
     */
    async search(searchTerm: string, limit: number = 20): Promise<CoachProfile[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('coach')
            .where('LOWER(coach.firstName) LIKE :pattern', { pattern })
            .orWhere('LOWER(coach.lastName) LIKE :pattern', { pattern })
            .orWhere('LOWER(coach.otherName) LIKE :pattern', { pattern })
            .orWhere('LOWER(coach.staffId) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('coach.firstName', 'ASC')
            .getMany();
    }

    /**
     * Check if staff ID exists
     */
    async existsByStaffId(staffId: string): Promise<boolean> {
        return this.exists({ staffId } as any);
    }

    /**
     * Find coaches by office
     */
    async findByOffice(office: string, relations?: string[]): Promise<CoachProfile[]> {
        return this.findAll({
            where: { office } as any,
            relations: relations as any,
            order: { firstName: 'ASC' } as any,
        });
    }

    /**
     * Count active coaches
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count coaches by sport
     */
    async countBySport(sportId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('coach')
            .leftJoin('coach.coachSports', 'coachSport')
            .leftJoin('coachSport.sport', 'sport')
            .where('sport.id = :sportId', { sportId })
            .andWhere('coachSport.removedAt IS NULL')
            .getCount();
    }

    /**
     * Find coaches with primary sport
     */
    async findWithPrimarySport(sportId: string, relations?: string[]): Promise<CoachProfile[]> {
        return this.repository
            .createQueryBuilder('coach')
            .leftJoinAndSelect('coach.coachSports', 'coachSport')
            .leftJoinAndSelect('coachSport.sport', 'sport')
            .where('sport.id = :sportId', { sportId })
            .andWhere('coachSport.isPrimary = :isPrimary', { isPrimary: true })
            .andWhere('coachSport.removedAt IS NULL')
            .orderBy('coach.firstName', 'ASC')
            .getMany();
    }

    /**
     * Find recent coaches
     */
    async findRecent(limit: number = 10, relations?: string[]): Promise<CoachProfile[]> {
        return this.repository.find({
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }
}
