import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository, PaginatedResult, PaginationOptions } from '../../common/database/base.repository';
import { AthleteProfile } from '../entities/athlete-profile.entity';
import { VerificationStatus } from '../../common/entities/base.entity';

@Injectable()
export class AthleteProfileRepository extends BaseRepository<AthleteProfile> {
    constructor(
        @InjectRepository(AthleteProfile)
        repository: Repository<AthleteProfile>,
    ) {
        super(repository);
    }

    /**
     * Find athlete by matric number
     */
    async findByMatricNumber(matricNumber: string, relations?: string[]): Promise<AthleteProfile | null> {
        return this.findOne({ matricNumber } as any, relations);
    }

    /**
     * Find athlete by public verification ID
     */
    async findByVerificationId(publicVerificationId: string, relations?: string[]): Promise<AthleteProfile | null> {
        return this.findOne({ publicVerificationId } as any, relations);
    }

    /**
     * Find athletes by faculty
     */
    async findByFaculty(facultyId: string, relations?: string[]): Promise<AthleteProfile[]> {
        const qb = this.repository
            .createQueryBuilder('athlete')
            .leftJoin('athlete.faculty', 'faculty')
            .where('faculty.id = :facultyId', { facultyId });

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`athlete.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find athletes by department
     */
    async findByDepartment(departmentId: string, relations?: string[]): Promise<AthleteProfile[]> {
        const qb = this.repository
            .createQueryBuilder('athlete')
            .leftJoin('athlete.department', 'department')
            .where('department.id = :departmentId', { departmentId });

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`athlete.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find athletes by sport
     */
    async findBySport(sportId: string, relations?: string[]): Promise<AthleteProfile[]> {
        const qb = this.repository
            .createQueryBuilder('athlete')
            .leftJoinAndSelect('athlete.athleteSports', 'athleteSport')
            .leftJoinAndSelect('athleteSport.sport', 'sport')
            .where('sport.id = :sportId', { sportId })
            .andWhere('athleteSport.leftAt IS NULL');

        if (relations && relations.length > 0) {
            const skipRelations = new Set(['athleteSports', 'athleteSports.sport']);
            relations
                .filter(r => !skipRelations.has(r))
                .forEach((relation) => {
                    qb.leftJoinAndSelect(`athlete.${relation}`, relation);
                });
        }

        return qb.getMany();
    }

    /**
     * Find verified athletes
     */
    async findVerified(relations?: string[]): Promise<AthleteProfile[]> {
        return this.findAll({
            where: { verificationStatus: VerificationStatus.APPROVED },
            relations: relations as any,
        });
    }

    /**
     * Find athletes pending verification
     */
    async findPendingVerification(relations?: string[]): Promise<AthleteProfile[]> {
        return this.findAll({
            where: { verificationStatus: VerificationStatus.PENDING },
            relations: relations as any,
        });
    }

    /**
     * Find athletes by verification status
     */
    async findByVerificationStatus(status: VerificationStatus, relations?: string[]): Promise<AthleteProfile[]> {
        return this.findAll({
            where: { verificationStatus: status },
            relations: relations as any,
        });
    }

    /**
     * Find athletes by year of entry
     */
    async findByYearOfEntry(year: number, relations?: string[]): Promise<AthleteProfile[]> {
        return this.findAll({
            where: { yearOfEntry: year } as any,
            relations: relations as any,
        });
    }

    /**
     * Search athletes by name or matric number
     */
    async search(searchTerm: string, limit: number = 20): Promise<AthleteProfile[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('athlete')
            .where('LOWER(athlete.firstName) LIKE :pattern', { pattern })
            .orWhere('LOWER(athlete.lastName) LIKE :pattern', { pattern })
            .orWhere('LOWER(athlete.otherName) LIKE :pattern', { pattern })
            .orWhere('LOWER(athlete.matricNumber) LIKE :pattern', { pattern })
            .limit(limit)
            .getMany();
    }

    /**
     * Check if matric number exists
     */
    async existsByMatricNumber(matricNumber: string): Promise<boolean> {
        return this.exists({ matricNumber } as any);
    }

    /**
     * Check if verification ID exists
     */
    async existsByVerificationId(publicVerificationId: string): Promise<boolean> {
        return this.exists({ publicVerificationId } as any);
    }

    /**
     * Find athletes by verifier
     */
    async findByVerifier(verifierId: string, relations?: string[]): Promise<AthleteProfile[]> {
        return this.findAll({
            where: { verifiedBy: { id: verifierId } } as any,
            relations: relations as any,
        });
    }

    /**
     * Count athletes by verification status
     */
    async countByVerificationStatus(status: VerificationStatus): Promise<number> {
        return this.count({ verificationStatus: status });
    }

    /**
     * Count athletes by faculty
     */
    async countByFaculty(facultyId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('athlete')
            .leftJoin('athlete.faculty', 'faculty')
            .where('faculty.id = :facultyId', { facultyId })
            .getCount();
    }

    /**
     * Count athletes by department
     */
    async countByDepartment(departmentId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('athlete')
            .leftJoin('athlete.department', 'department')
            .where('department.id = :departmentId', { departmentId })
            .getCount();
    }

    /**
     * Find paginated athletes with optional filters
     */
    async findWithPagination(
        options: PaginationOptions,
        filters?: {
            facultyId?: string;
            departmentId?: string;
            status?: VerificationStatus;
            yearOfEntry?: number;
        },
    ): Promise<PaginatedResult<AthleteProfile>> {
        const { page, limit, sortBy = 'createdAt', sortOrder = 'DESC' } = options;
        const skip = (page - 1) * limit;

        const qb = this.repository.createQueryBuilder('athlete');

        if (filters?.facultyId) {
            qb.leftJoin('athlete.faculty', 'faculty').andWhere('faculty.id = :facultyId', { facultyId: filters.facultyId });
        }
        if (filters?.departmentId) {
            qb.leftJoin('athlete.department', 'department').andWhere('department.id = :departmentId', { departmentId: filters.departmentId });
        }
        if (filters?.status) {
            qb.andWhere('athlete.verificationStatus = :status', { status: filters.status });
        }
        if (filters?.yearOfEntry) {
            qb.andWhere('athlete.yearOfEntry = :yearOfEntry', { yearOfEntry: filters.yearOfEntry });
        }

        const [items, total] = await qb
            .orderBy(`athlete.${sortBy}`, sortOrder)
            .skip(skip)
            .take(limit)
            .getManyAndCount();

        return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
    }


}
