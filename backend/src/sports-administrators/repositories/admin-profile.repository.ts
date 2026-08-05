import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { AdminProfile } from '../entities/admin-profile.entity';

@Injectable()
export class AdminProfileRepository extends BaseRepository<AdminProfile> {
    constructor(
        @InjectRepository(AdminProfile)
        repository: Repository<AdminProfile>,
    ) {
        super(repository);
    }

    /**
     * Find admin by staff ID
     */
    async findByStaffId(staffId: string, relations?: string[]): Promise<AdminProfile | null> {
        return this.findOne({ staffId } as any, relations);
    }

    /**
     * Find active admins
     */
    async findActive(relations?: string[]): Promise<AdminProfile[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { firstName: 'ASC' } as any,
        });
    }

    /**
     * Find inactive admins
     */
    async findInactive(relations?: string[]): Promise<AdminProfile[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { firstName: 'ASC' } as any,
        });
    }

    /**
     * Find admins by position
     */
    async findByPosition(position: string, relations?: string[]): Promise<AdminProfile[]> {
        return this.findAll({
            where: { position } as any,
            relations: relations as any,
            order: { firstName: 'ASC' } as any,
        });
    }

    /**
     * Search admins by name, staff ID, or position
     */
    async search(searchTerm: string, limit: number = 20): Promise<AdminProfile[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('admin')
            .where('LOWER(admin.firstName) LIKE :pattern', { pattern })
            .orWhere('LOWER(admin.lastName) LIKE :pattern', { pattern })
            .orWhere('LOWER(admin.otherName) LIKE :pattern', { pattern })
            .orWhere('LOWER(admin.staffId) LIKE :pattern', { pattern })
            .orWhere('LOWER(admin.position) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('admin.firstName', 'ASC')
            .getMany();
    }

    /**
     * Check if staff ID exists
     */
    async existsByStaffId(staffId: string): Promise<boolean> {
        return this.exists({ staffId } as any);
    }

    /**
     * Count active admins
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count verified athletes by admin
     */
    async countVerifiedAthletes(adminProfileId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('admin')
            .leftJoin('admin.verifiedAthletes', 'athlete')
            .where('admin.id = :adminProfileId', { adminProfileId })
            .getCount();
    }

    /**
     * Count verified documents by admin
     */
    async countVerifiedDocuments(adminProfileId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('admin')
            .leftJoin('admin.verifiedDocuments', 'document')
            .where('admin.id = :adminProfileId', { adminProfileId })
            .getCount();
    }

    /**
     * Count assigned coach sports by admin
     */
    async countAssignedCoachSports(adminProfileId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('admin')
            .leftJoin('admin.assignedCoachSports', 'coachSport')
            .where('admin.id = :adminProfileId', { adminProfileId })
            .getCount();
    }

    /**
     * Find recent admins
     */
    async findRecent(limit: number = 10, relations?: string[]): Promise<AdminProfile[]> {
        return this.repository.find({
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }

    /**
     * Find all admins ordered by name
     */
    async findAllOrdered(relations?: string[]): Promise<AdminProfile[]> {
        return this.findAll({
            relations: relations as any,
            order: { firstName: 'ASC', lastName: 'ASC' } as any,
        });
    }

    /**
     * Get admin statistics
     */
    async getAdminStats(adminProfileId: string): Promise<{
        verifiedAthletesCount: number;
        verifiedDocumentsCount: number;
        assignedCoachSportsCount: number;
    }> {
        const [verifiedAthletesCount, verifiedDocumentsCount, assignedCoachSportsCount] = await Promise.all([
            this.countVerifiedAthletes(adminProfileId),
            this.countVerifiedDocuments(adminProfileId),
            this.countAssignedCoachSports(adminProfileId),
        ]);

        return {
            verifiedAthletesCount,
            verifiedDocumentsCount,
            assignedCoachSportsCount,
        };
    }
}
