import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { AthleteSport } from '../entities/athlete-sport.entity';

@Injectable()
export class AthleteSportRepository extends BaseRepository<AthleteSport> {
    constructor(
        @InjectRepository(AthleteSport)
        repository: Repository<AthleteSport>,
    ) {
        super(repository);
    }

    /**
     * Find athlete sports by athlete profile ID
     */
    async findByAthleteProfile(athleteProfileId: string, relations?: string[]): Promise<AthleteSport[]> {
        return this.findAll({
            where: { athleteProfile: { id: athleteProfileId } } as any,
            relations: relations as any,
        });
    }

    /**
     * Find athlete sports by sport ID
     */
    async findBySport(sportId: string, relations?: string[]): Promise<AthleteSport[]> {
        return this.findAll({
            where: { sport: { id: sportId } } as any,
            relations: relations as any,
        });
    }

    /**
     * Find active athlete sports (not left)
     */
    async findActive(athleteProfileId: string, relations?: string[]): Promise<AthleteSport[]> {
        return this.repository
            .createQueryBuilder('athleteSport')
            .where('athleteSport.athleteProfile.id = :athleteProfileId', { athleteProfileId })
            .andWhere("athleteSport.status = 'active'")
            .getMany();
    }

    /**
     * Find primary sport for an athlete
     */
    async findPrimarySport(athleteProfileId: string, relations?: string[]): Promise<AthleteSport | null> {
        return this.repository.findOne({
            where: { 
                athleteProfile: { id: athleteProfileId } as any,
                isPrimary: true,
                status: 'active' as any,
            },
            relations: relations as any,
        });
    }

    /**
     * Find athlete sport by athlete and sport
     */
    async findByAthleteAndSport(athleteProfileId: string, sportId: string, relations?: string[]): Promise<AthleteSport | null> {
        return this.repository.findOne({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
            },
            relations: relations as any,
        });
    }

    /**
     * Find athletes who left a sport
     */
    async findLeftAthletes(sportId: string, relations?: string[]): Promise<AthleteSport[]> {
        return this.repository
            .createQueryBuilder('athleteSport')
            .where('athleteSport.sport.id = :sportId', { sportId })
            .andWhere("athleteSport.status = 'left'")
            .orderBy('athleteSport.leftAt', 'DESC')
            .getMany();
    }

    /**
     * Count active members of a sport
     */
    async countActiveBySport(sportId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('athleteSport')
            .where('athleteSport.sport.id = :sportId', { sportId })
            .andWhere("athleteSport.status = 'active'")
            .getCount();
    }

    /**
     * Check if athlete is member of sport
     */
    async isAthleteInSport(athleteProfileId: string, sportId: string): Promise<boolean> {
        const count = await this.repository
            .createQueryBuilder('athleteSport')
            .where('athleteSport.athleteProfile.id = :athleteProfileId', { athleteProfileId })
            .andWhere('athleteSport.sport.id = :sportId', { sportId })
            .andWhere("athleteSport.status = 'active'")
            .getCount();
        
        return count > 0;
    }
}
