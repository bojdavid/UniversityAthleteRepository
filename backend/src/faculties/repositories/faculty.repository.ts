import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Faculty } from '../entities/faculty.entity';

@Injectable()
export class FacultyRepository extends BaseRepository<Faculty> {
    constructor(
        @InjectRepository(Faculty)
        repository: Repository<Faculty>,
    ) {
        super(repository);
    }

    /**
     * Find faculty by code
     */
    async findByCode(code: string, relations?: string[]): Promise<Faculty | null> {
        return this.findOne({ code } as any, relations);
    }

    /**
     * Find faculty by name
     */
    async findByName(name: string, relations?: string[]): Promise<Faculty | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Search faculties by name or code
     */
    async search(searchTerm: string, limit: number = 20): Promise<Faculty[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('faculty')
            .where('LOWER(faculty.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(faculty.code) LIKE :pattern', { pattern })
            .orWhere('LOWER(faculty.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('faculty.name', 'ASC')
            .getMany();
    }

    /**
     * Check if faculty code exists
     */
    async existsByCode(code: string): Promise<boolean> {
        return this.exists({ code } as any);
    }

    /**
     * Check if faculty name exists
     */
    async existsByName(name: string): Promise<boolean> {
        return this.exists({ name } as any);
    }

    /**
     * Find all faculties ordered by name
     */
    async findAllOrdered(relations?: string[]): Promise<Faculty[]> {
        return this.findAll({
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Count athletes by faculty
     */
    async countAthletes(facultyId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('faculty')
            .leftJoin('faculty.athleteProfiles', 'athlete')
            .where('faculty.id = :facultyId', { facultyId })
            .getCount();
    }

    /**
     * Count departments by faculty
     */
    async countDepartments(facultyId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('faculty')
            .leftJoin('faculty.departments', 'department')
            .where('faculty.id = :facultyId', { facultyId })
            .getCount();
    }
}
