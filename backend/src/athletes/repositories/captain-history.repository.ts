import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { CaptainHistory } from '../entities/captain-history.entity';

@Injectable()
export class CaptainHistoryRepository extends BaseRepository<CaptainHistory> {
    constructor(
        @InjectRepository(CaptainHistory)
        repository: Repository<CaptainHistory>,
    ) {
        super(repository);
    }

    /**
     * Find captain histories by athlete profile
     */
    async findByAthleteProfile(athleteProfileId: string, relations?: string[]): Promise<CaptainHistory[]> {
        return this.findAll({
            where: { athleteProfile: { id: athleteProfileId } } as any,
            relations: relations as any,
            order: { startDate: 'DESC' } as any,
        });
    }

    /**
     * Find captain histories by sport
     */
    async findBySport(sportId: string, relations?: string[]): Promise<CaptainHistory[]> {
        return this.findAll({
            where: { sport: { id: sportId } } as any,
            relations: relations as any,
            order: { startDate: 'DESC' } as any,
        });
    }

    /**
     * Find current captain for a sport
     */
    async findCurrentCaptain(sportId: string, relations?: string[]): Promise<CaptainHistory | null> {
        return this.repository.findOne({
            where: {
                sport: { id: sportId } as any,
                isCurrent: true,
            },
            relations: relations as any,
        });
    }

    /**
     * Find all current captains
     */
    async findAllCurrentCaptains(relations?: string[]): Promise<CaptainHistory[]> {
        return this.findAll({
            where: { isCurrent: true },
            relations: relations as any,
        });
    }

    /**
     * Find captain histories assigned by a coach
     */
    async findByAssigner(coachProfileId: string, relations?: string[]): Promise<CaptainHistory[]> {
        return this.findAll({
            where: { assignedBy: { id: coachProfileId } } as any,
            relations: relations as any,
            order: { startDate: 'DESC' } as any,
        });
    }

    /**
     * Find active captain history for athlete in sport
     */
    async findActiveForAthleteSport(athleteProfileId: string, sportId: string, relations?: string[]): Promise<CaptainHistory | null> {
        return this.repository.findOne({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
                isCurrent: true,
            },
            relations: relations as any,
        });
    }

    /**
     * Find captain history by date range
     */
    async findByDateRange(sportId: string, startDate: Date, endDate: Date, relations?: string[]): Promise<CaptainHistory[]> {
        return this.repository
            .createQueryBuilder('captain')
            .where('captain.sport.id = :sportId', { sportId })
            .andWhere('captain.startDate <= :endDate', { endDate })
            .andWhere('(captain.endDate IS NULL OR captain.endDate >= :startDate)', { startDate })
            .orderBy('captain.startDate', 'DESC')
            .getMany();
    }

    /**
     * Check if athlete is current captain of sport
     */
    async isCurrentCaptain(athleteProfileId: string, sportId: string): Promise<boolean> {
        const count = await this.repository.count({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
                isCurrent: true,
            },
        });
        
        return count > 0;
    }

    /**
     * Check if athlete has ever been captain of sport
     */
    async hasBeenCaptain(athleteProfileId: string, sportId: string): Promise<boolean> {
        const count = await this.repository.count({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
            },
        });
        
        return count > 0;
    }

    /**
     * Find past captains of a sport
     */
    async findPastCaptains(sportId: string, relations?: string[]): Promise<CaptainHistory[]> {
        return this.repository.find({
            where: {
                sport: { id: sportId } as any,
                isCurrent: false,
            },
            relations: relations as any,
            order: { endDate: 'DESC' } as any,
        });
    }

    /**
     * Count captaincy terms for an athlete
     */
    async countByAthlete(athleteProfileId: string): Promise<number> {
        return this.count({ athleteProfile: { id: athleteProfileId } } as any);
    }

    /**
     * Find all current captains for a given sport (max 2 expected)
     */
    async findCurrentBySport(sportId: string): Promise<CaptainHistory[]> {
        return this.repository.find({
            where: {
                sport: { id: sportId } as any,
                isCurrent: true,
            },
            relations: {
                athleteProfile: { user: true } as any,
                sport: true,
                assignedBy: true,
            } as any,
            order: { startDate: 'ASC' } as any,
        });
    }
}
