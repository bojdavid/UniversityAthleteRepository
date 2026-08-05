import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { RegistrationForm } from '../entities/registration-form.entity';
import { RegistrationFormStatus } from '../../common/entities/base.entity';

@Injectable()
export class RegistrationFormRepository extends BaseRepository<RegistrationForm> {
    constructor(
        @InjectRepository(RegistrationForm)
        repository: Repository<RegistrationForm>,
    ) {
        super(repository);
    }

    /**
     * Find registration forms by coach profile
     */
    async findByCoachProfile(coachProfileId: string, relations?: string[]): Promise<RegistrationForm[]> {
        return this.findAll({
            where: { coachProfile: { id: coachProfileId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find registration forms by sport
     */
    async findBySport(sportId: string, relations?: string[]): Promise<RegistrationForm[]> {
        return this.findAll({
            where: { sport: { id: sportId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find registration forms by status
     */
    async findByStatus(status: RegistrationFormStatus, relations?: string[]): Promise<RegistrationForm[]> {
        return this.findAll({
            where: { status },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find draft forms
     */
    async findDrafts(relations?: string[]): Promise<RegistrationForm[]> {
        return this.findByStatus(RegistrationFormStatus.DRAFT, relations);
    }

    /**
     * Find published forms
     */
    async findPublished(relations?: string[]): Promise<RegistrationForm[]> {
        return this.findByStatus(RegistrationFormStatus.PUBLISHED, relations);
    }

    /**
     * Find closed forms
     */
    async findClosed(relations?: string[]): Promise<RegistrationForm[]> {
        return this.findByStatus(RegistrationFormStatus.CLOSED, relations);
    }

    /**
     * Find archived forms
     */
    async findArchived(relations?: string[]): Promise<RegistrationForm[]> {
        return this.findByStatus(RegistrationFormStatus.ARCHIVED, relations);
    }

    /**
     * Find active forms
     */
    async findActive(relations?: string[]): Promise<RegistrationForm[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find required forms
     */
    async findRequired(relations?: string[]): Promise<RegistrationForm[]> {
        return this.findAll({
            where: { isRequired: true },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find forms with upcoming deadlines
     */
    async findUpcoming(relations?: string[]): Promise<RegistrationForm[]> {
        const today = new Date();
        
        const qb = this.repository
            .createQueryBuilder('form')
            .where('form.submissionDeadline >= :today', { today })
            .andWhere('form.status = :status', { status: RegistrationFormStatus.PUBLISHED })
            .orderBy('form.submissionDeadline', 'ASC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`form.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find forms with past deadlines
     */
    async findPastDeadline(relations?: string[]): Promise<RegistrationForm[]> {
        const today = new Date();
        
        const qb = this.repository
            .createQueryBuilder('form')
            .where('form.submissionDeadline < :today', { today })
            .andWhere('form.status = :status', { status: RegistrationFormStatus.PUBLISHED })
            .orderBy('form.submissionDeadline', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`form.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Search forms by title
     */
    async search(searchTerm: string, limit: number = 20): Promise<RegistrationForm[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('form')
            .where('LOWER(form.title) LIKE :pattern', { pattern })
            .orWhere('LOWER(form.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('form.createdAt', 'DESC')
            .getMany();
    }

    /**
     * Find forms by coach and sport
     */
    async findByCoachAndSport(coachProfileId: string, sportId: string, relations?: string[]): Promise<RegistrationForm[]> {
        return this.repository.find({
            where: {
                coachProfile: { id: coachProfileId } as any,
                sport: { id: sportId } as any,
            },
            relations: relations as any,
            order: { createdAt: 'DESC' },
        });
    }

    /**
     * Count forms by coach
     */
    async countByCoachProfile(coachProfileId: string): Promise<number> {
        return this.count({ coachProfile: { id: coachProfileId } } as any);
    }

    /**
     * Count forms by sport
     */
    async countBySport(sportId: string): Promise<number> {
        return this.count({ sport: { id: sportId } } as any);
    }

    /**
     * Count forms by status
     */
    async countByStatus(status: RegistrationFormStatus): Promise<number> {
        return this.count({ status });
    }

    /**
     * Find recent forms
     */
    async findRecent(limit: number = 10, relations?: string[]): Promise<RegistrationForm[]> {
        return this.repository.find({
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }

    /**
     * Find forms created by user
     */
    async findByCreator(creatorId: string, relations?: string[]): Promise<RegistrationForm[]> {
        return this.findAll({
            where: { createdBy: { id: creatorId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }
}
