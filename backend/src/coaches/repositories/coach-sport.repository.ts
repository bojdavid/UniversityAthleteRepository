import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { CoachSport } from '../entities/coach-sport.entity';

@Injectable()
export class CoachSportRepository extends BaseRepository<CoachSport> {
    constructor(
        @InjectRepository(CoachSport)
        repository: Repository<CoachSport>,
    ) {
        super(repository);
    }

    /**
     * Find coach sports by coach profile
     */
    async findByCoachProfile(coachProfileId: string, relations?: string[]): Promise<CoachSport[]> {
        return this.findAll({
            where: { coachProfile: { id: coachProfileId } } as any,
            relations: relations as any,
            order: { assignedAt: 'DESC' } as any,
        });
    }

    /**
     * Find coach sports by sport
     */
    async findBySport(sportId: string, relations?: string[]): Promise<CoachSport[]> {
        return this.findAll({
            where: { sport: { id: sportId } } as any,
            relations: relations as any,
            order: { assignedAt: 'DESC' } as any,
        });
    }

    /**
     * Find active coach sports (not removed)
     */
    async findActiveByCoach(coachProfileId: string, relations?: string[]): Promise<CoachSport[]> {
        return this.repository
            .createQueryBuilder('coachSport')
            .where('coachSport.coachProfile.id = :coachProfileId', { coachProfileId })
            .andWhere('coachSport.removedAt IS NULL')
            .orderBy('coachSport.assignedAt', 'DESC')
            .getMany();
    }

    /**
     * Find active coaches for a sport
     */
    async findActiveBySport(sportId: string, relations?: string[]): Promise<CoachSport[]> {
        return this.repository
            .createQueryBuilder('coachSport')
            .where('coachSport.sport.id = :sportId', { sportId })
            .andWhere('coachSport.removedAt IS NULL')
            .orderBy('coachSport.assignedAt', 'DESC')
            .getMany();
    }

    /**
     * Find primary sport for a coach
     */
    async findPrimarySport(coachProfileId: string, relations?: string[]): Promise<CoachSport | null> {
        return this.repository.findOne({
            where: {
                coachProfile: { id: coachProfileId } as any,
                isPrimary: true,
                removedAt: null as any,
            },
            relations: relations as any,
        });
    }

    /**
     * Find coach sport by coach and sport
     */
    async findByCoachAndSport(coachProfileId: string, sportId: string, relations?: string[]): Promise<CoachSport | null> {
        return this.repository.findOne({
            where: {
                coachProfile: { id: coachProfileId } as any,
                sport: { id: sportId } as any,
            },
            relations: relations as any,
        });
    }

    /**
     * Find removed coach sports
     */
    async findRemovedByCoach(coachProfileId: string, relations?: string[]): Promise<CoachSport[]> {
        return this.repository
            .createQueryBuilder('coachSport')
            .where('coachSport.coachProfile.id = :coachProfileId', { coachProfileId })
            .andWhere('coachSport.removedAt IS NOT NULL')
            .orderBy('coachSport.removedAt', 'DESC')
            .getMany();
    }

    /**
     * Find coach sports assigned by admin
     */
    async findByAssigner(adminProfileId: string, relations?: string[]): Promise<CoachSport[]> {
        return this.findAll({
            where: { assignedBy: { id: adminProfileId } } as any,
            relations: relations as any,
            order: { assignedAt: 'DESC' } as any,
        });
    }

    /**
     * Count active sports for a coach
     */
    async countActiveByCoach(coachProfileId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('coachSport')
            .where('coachSport.coachProfile.id = :coachProfileId', { coachProfileId })
            .andWhere('coachSport.removedAt IS NULL')
            .getCount();
    }

    /**
     * Count active coaches for a sport
     */
    async countActiveBySport(sportId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('coachSport')
            .where('coachSport.sport.id = :sportId', { sportId })
            .andWhere('coachSport.removedAt IS NULL')
            .getCount();
    }

    /**
     * Check if coach is assigned to sport
     */
    async isCoachAssignedToSport(coachProfileId: string, sportId: string): Promise<boolean> {
        const count = await this.repository
            .createQueryBuilder('coachSport')
            .where('coachSport.coachProfile.id = :coachProfileId', { coachProfileId })
            .andWhere('coachSport.sport.id = :sportId', { sportId })
            .andWhere('coachSport.removedAt IS NULL')
            .getCount();
        
        return count > 0;
    }

    /**
     * Find primary coaches for a sport
     */
    async findPrimaryCoachesBySport(sportId: string, relations?: string[]): Promise<CoachSport[]> {
        return this.repository.find({
            where: {
                sport: { id: sportId } as any,
                isPrimary: true,
                removedAt: null as any,
            },
            relations: relations as any,
            order: { assignedAt: 'DESC' },
        });
    }
}
