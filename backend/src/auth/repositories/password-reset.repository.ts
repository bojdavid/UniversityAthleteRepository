import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { PasswordReset } from '../entities/password-reset.entity';

@Injectable()
export class PasswordResetRepository extends BaseRepository<PasswordReset> {
    constructor(
        @InjectRepository(PasswordReset)
        repository: Repository<PasswordReset>,
    ) {
        super(repository);
    }

    /**
     * Find all password reset records for a user
     */
    async findByUser(userId: string, relations?: string[]): Promise<PasswordReset[]> {
        return this.findAll({
            where: { user: { id: userId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find a password reset record by its hashed token
     */
    async findByHashedToken(hashedToken: string, relations?: string[]): Promise<PasswordReset | null> {
        return this.findOne({ hashedToken } as any, relations);
    }

    /**
     * Find a valid (not used and not expired) reset record by hashed token.
     * Both conditions are enforced here so callers do not need to re-check.
     */
    async findValidByHashedToken(hashedToken: string, relations?: string[]): Promise<PasswordReset | null> {
        const now = new Date();

        const qb = this.repository
            .createQueryBuilder('reset')
            .where('reset.hashedToken = :hashedToken', { hashedToken })
            .andWhere('reset.usedAt IS NULL')
            .andWhere('reset.expiresAt > :now', { now });

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`reset.${relation}`, relation);
            });
        }

        return qb.getOne();
    }

    /**
     * Find pending (not yet used) resets for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug where 'reset.user.id' does not auto-join.
     */
    async findPendingByUser(userId: string, relations?: string[]): Promise<PasswordReset[]> {
        const qb = this.repository
            .createQueryBuilder('reset')
            .leftJoin('reset.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('reset.usedAt IS NULL')
            .orderBy('reset.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`reset.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find expired (past expiresAt and not yet used) reset records
     */
    async findExpired(relations?: string[]): Promise<PasswordReset[]> {
        const now = new Date();

        const qb = this.repository
            .createQueryBuilder('reset')
            .where('reset.expiresAt <= :now', { now })
            .andWhere('reset.usedAt IS NULL')
            .orderBy('reset.expiresAt', 'ASC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`reset.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find used resets for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async findUsedByUser(userId: string, relations?: string[]): Promise<PasswordReset[]> {
        const qb = this.repository
            .createQueryBuilder('reset')
            .leftJoin('reset.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('reset.usedAt IS NOT NULL')
            .orderBy('reset.usedAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`reset.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Mark a reset record as used (set usedAt = now)
     */
    async markAsUsed(resetId: string): Promise<boolean> {
        const now = new Date();
        const result = await this.repository.update(resetId, {
            usedAt: now,
        } as any);
        return (result.affected || 0) > 0;
    }

    /**
     * Check whether a hashed token is currently valid (not used, not expired)
     */
    async isTokenValid(hashedToken: string): Promise<boolean> {
        const now = new Date();
        const count = await this.repository
            .createQueryBuilder('reset')
            .where('reset.hashedToken = :hashedToken', { hashedToken })
            .andWhere('reset.usedAt IS NULL')
            .andWhere('reset.expiresAt > :now', { now })
            .getCount();
        return count > 0;
    }

    /**
     * Count pending (not yet used) resets for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async countPendingByUser(userId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('reset')
            .leftJoin('reset.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('reset.usedAt IS NULL')
            .getCount();
    }

    /**
     * Hard-delete expired reset records (cleanup job helper)
     */
    async deleteExpired(): Promise<number> {
        const now = new Date();
        const result = await this.repository
            .createQueryBuilder()
            .delete()
            .where('expires_at <= :now', { now })
            .andWhere('used_at IS NULL')
            .execute();
        return result.affected || 0;
    }

    /**
     * Hard-delete all pending resets for a user (e.g. before issuing a new one)
     */
    async deletePendingByUser(userId: string): Promise<number> {
        const result = await this.repository
            .createQueryBuilder()
            .delete()
            .where('user_id = :userId', { userId })
            .andWhere('used_at IS NULL')
            .execute();
        return result.affected || 0;
    }

    /**
     * Find the most recent reset records for a user
     */
    async findRecentByUser(userId: string, limit: number = 5, relations?: string[]): Promise<PasswordReset[]> {
        return this.repository.find({
            where: { user: { id: userId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }

    /**
     * Check whether a user has made a reset request within the last N minutes.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async hasRecentRequest(userId: string, minutesAgo: number): Promise<boolean> {
        const cutoffTime = new Date();
        cutoffTime.setMinutes(cutoffTime.getMinutes() - minutesAgo);

        const count = await this.repository
            .createQueryBuilder('reset')
            .leftJoin('reset.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('reset.createdAt >= :cutoffTime', { cutoffTime })
            .getCount();

        return count > 0;
    }
}
