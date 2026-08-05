import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { User } from '../entities/user.entity';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';

@Injectable()
export class UserRepository extends BaseRepository<User> {
    constructor(
        @InjectRepository(User)
        repository: Repository<User>,
    ) {
        super(repository);
    }

    /**
     * Find user by email
     */
    async findByEmail(email: string, relations?: string[]): Promise<User | null> {
        return this.findOne({ email } as any, relations);
    }

    /**
     * Find users by role
     */
    async findByRole(role: UserRole, relations?: string[]): Promise<User[]> {
        return this.findAll({
            where: { role },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find users by account status
     */
    async findByAccountStatus(status: AccountStatus, relations?: string[]): Promise<User[]> {
        return this.findAll({
            where: { accountStatus: status },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find active users
     */
    async findActive(relations?: string[]): Promise<User[]> {
        return this.findByAccountStatus(AccountStatus.ACTIVE, relations);
    }

    /**
     * Find inactive users
     */
    async findInactive(relations?: string[]): Promise<User[]> {
        return this.findByAccountStatus(AccountStatus.INACTIVE, relations);
    }

    /**
     * Find suspended users
     */
    async findSuspended(relations?: string[]): Promise<User[]> {
        return this.findByAccountStatus(AccountStatus.SUSPENDED, relations);
    }

    /**
     * Find pending verification users
     */
    async findPendingVerification(relations?: string[]): Promise<User[]> {
        return this.findByAccountStatus(AccountStatus.PENDING_VERIFICATION, relations);
    }

    /**
     * Find verified users
     */
    async findVerified(relations?: string[]): Promise<User[]> {
        return this.findAll({
            where: { emailVerified: true },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find unverified users
     */
    async findUnverified(relations?: string[]): Promise<User[]> {
        return this.findAll({
            where: { emailVerified: false },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Search users by email
     */
    async search(searchTerm: string, limit: number = 20): Promise<User[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('user')
            .where('LOWER(user.email) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('user.createdAt', 'DESC')
            .getMany();
    }

    /**
     * Check if email exists
     */
    async existsByEmail(email: string): Promise<boolean> {
        return this.exists({ email } as any);
    }

    /**
     * Find athletes
     */
    async findAthletes(relations?: string[]): Promise<User[]> {
        return this.findByRole(UserRole.ATHLETE, relations);
    }

    /**
     * Find coaches
     */
    async findCoaches(relations?: string[]): Promise<User[]> {
        return this.findByRole(UserRole.COACH, relations);
    }

    /**
     * Find sports administrators
     */
    async findSportsAdmins(relations?: string[]): Promise<User[]> {
        return this.findByRole(UserRole.SPORTS_ADMIN, relations);
    }

    /**
     * Count users by role
     */
    async countByRole(role: UserRole): Promise<number> {
        return this.count({ role });
    }

    /**
     * Count users by account status
     */
    async countByAccountStatus(status: AccountStatus): Promise<number> {
        return this.count({ accountStatus: status });
    }

    /**
     * Count verified users
     */
    async countVerified(): Promise<number> {
        return this.count({ emailVerified: true });
    }

    /**
     * Count unverified users
     */
    async countUnverified(): Promise<number> {
        return this.count({ emailVerified: false });
    }

    /**
     * Find recent users
     */
    async findRecent(limit: number = 10, relations?: string[]): Promise<User[]> {
        return this.repository.find({
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }

    /**
     * Find users by role and status
     */
    async findByRoleAndStatus(role: UserRole, status: AccountStatus, relations?: string[]): Promise<User[]> {
        return this.repository.find({
            where: {
                role,
                accountStatus: status,
            },
            relations: relations as any,
            order: { createdAt: 'DESC' },
        });
    }

    /**
     * Find users registered within date range
     */
    async findByRegistrationDateRange(startDate: Date, endDate: Date, relations?: string[]): Promise<User[]> {
        return this.repository
            .createQueryBuilder('user')
            .where('user.createdAt >= :startDate', { startDate })
            .andWhere('user.createdAt <= :endDate', { endDate })
            .orderBy('user.createdAt', 'DESC')
            .getMany();
    }

    /**
     * Update account status
     */
    async updateAccountStatus(userId: string, status: AccountStatus): Promise<boolean> {
        const result = await this.repository.update(userId, {
            accountStatus: status,
        } as any);

        return (result.affected || 0) > 0;
    }

    /**
     * Mark email as verified
     */
    async markEmailAsVerified(userId: string): Promise<boolean> {
        const result = await this.repository.update(userId, {
            emailVerified: true,
            accountStatus: AccountStatus.ACTIVE,
        } as any);

        return (result.affected || 0) > 0;
    }

    /**
     * Update password hash
     */
    async updatePasswordHash(userId: string, passwordHash: string): Promise<boolean> {
        const result = await this.repository.update(userId, {
            passwordHash,
        } as any);

        return (result.affected || 0) > 0;
    }
}
