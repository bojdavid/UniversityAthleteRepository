import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Department } from '../entities/department.entity';

@Injectable()
export class DepartmentRepository extends BaseRepository<Department> {
    constructor(
        @InjectRepository(Department)
        repository: Repository<Department>,
    ) {
        super(repository);
    }

    /**
     * Find departments by faculty
     */
    async findByFaculty(facultyId: string, relations?: string[]): Promise<Department[]> {
        return this.findAll({
            where: { faculty: { id: facultyId } } as any,
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Find department by code and faculty
     */
    async findByCodeAndFaculty(code: string, facultyId: string, relations?: string[]): Promise<Department | null> {
        return this.repository.findOne({
            where: {
                code,
                faculty: { id: facultyId } as any,
            },
            relations: relations as any,
        });
    }

    /**
     * Find department by name
     */
    async findByName(name: string, relations?: string[]): Promise<Department | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Search departments by name or code
     */
    async search(searchTerm: string, limit: number = 20): Promise<Department[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('department')
            .where('LOWER(department.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(department.code) LIKE :pattern', { pattern })
            .orWhere('LOWER(department.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('department.name', 'ASC')
            .getMany();
    }

    /**
     * Check if department code exists in faculty
     */
    async existsByCodeAndFaculty(code: string, facultyId: string): Promise<boolean> {
        const count = await this.repository.count({
            where: {
                code,
                faculty: { id: facultyId } as any,
            },
        });
        
        return count > 0;
    }

    /**
     * Find all departments ordered by name
     */
    async findAllOrdered(relations?: string[]): Promise<Department[]> {
        return this.findAll({
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Count athletes by department
     */
    async countAthletes(departmentId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('department')
            .leftJoin('department.athleteProfiles', 'athlete')
            .where('department.id = :departmentId', { departmentId })
            .getCount();
    }

    /**
     * Count departments by faculty
     */
    async countByFaculty(facultyId: string): Promise<number> {
        return this.count({ faculty: { id: facultyId } } as any);
    }
}
