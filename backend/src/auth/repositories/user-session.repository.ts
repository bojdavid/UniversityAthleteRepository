import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { UserSession } from '../entities/user-session.entity';

@Injectable()
export class UserSessionRepository extends BaseRepository<UserSession> {
    constructor(
        @InjectRepository(UserSession)
        repository: Repository<UserSession>,
    ) {
        super(repository);
    }

    /**
     * Find all sessions for a user
     */
    async findByUser(userId: string, relations?: string[]): Promise<UserSession[]> {
        return this.findAll({
            where: { user: { id: userId } } as any,
            relations: relations as any,
            order: { lastActivity: 'DESC' } as any,
        });
    }

    /**
     * Find a session by its refresh token hash
     */
    async findByRefreshTokenHash(refreshTokenHash: string, relations?: string[]): Promise<UserSession | null> {
        return this.findOne({ refreshTokenHash } as any, relations);
    }

    /**
     * Find active (not revoked and not expired) sessions for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug where 'session.user.id' does not auto-join.
     */
    async findActiveByUser(userId: string, relations?: string[]): Promise<UserSession[]> {
        const now = new Date();

        const qb = this.repository
            .createQueryBuilder('session')
            .leftJoin('session.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('session.revokedAt IS NULL')
            .andWhere('session.expiresAt > :now', { now })
            .orderBy('session.lastActivity', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`session.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find the current session for a user (isCurrent = true and not revoked).
     * Uses the TypeORM find() API which handles nested relation conditions correctly.
     */
    async findCurrentByUser(userId: string, relations?: string[]): Promise<UserSession | null> {
        return this.repository.findOne({
            where: {
                user: { id: userId } as any,
                isCurrent: true,
                revokedAt: null as any,
            },
            relations: relations as any,
        });
    }

    /**
     * Find sessions that have passed their expiresAt timestamp and have not been revoked
     */
    async findExpired(relations?: string[]): Promise<UserSession[]> {
        const now = new Date();

        const qb = this.repository
            .createQueryBuilder('session')
            .where('session.expiresAt <= :now', { now })
            .andWhere('session.revokedAt IS NULL')
            .orderBy('session.expiresAt', 'ASC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`session.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find revoked sessions for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async findRevokedByUser(userId: string, relations?: string[]): Promise<UserSession[]> {
        const qb = this.repository
            .createQueryBuilder('session')
            .leftJoin('session.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('session.revokedAt IS NOT NULL')
            .orderBy('session.revokedAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`session.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find sessions by IP address
     */
    async findByIpAddress(ipAddress: string, relations?: string[]): Promise<UserSession[]> {
        return this.findAll({
            where: { ipAddress } as any,
            relations: relations as any,
            order: { lastActivity: 'DESC' } as any,
        });
    }

    /**
     * Find sessions by device name
     */
    async findByDevice(deviceName: string, relations?: string[]): Promise<UserSession[]> {
        return this.findAll({
            where: { deviceName } as any,
            relations: relations as any,
            order: { lastActivity: 'DESC' } as any,
        });
    }

    /**
     * Find the most recent sessions for a user
     */
    async findRecentByUser(userId: string, limit: number = 10, relations?: string[]): Promise<UserSession[]> {
        return this.repository.find({
            where: { user: { id: userId } } as any,
            relations: relations as any,
            order: { lastActivity: 'DESC' },
            take: limit,
        });
    }

    /**
     * Count active (not revoked and not expired) sessions for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async countActiveByUser(userId: string): Promise<number> {
        const now = new Date();
        return this.repository
            .createQueryBuilder('session')
            .leftJoin('session.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('session.revokedAt IS NULL')
            .andWhere('session.expiresAt > :now', { now })
            .getCount();
    }

    /**
     * Revoke all sessions for a user except the specified current session.
     * Uses the FK column name directly in the WHERE clause, which is the
     * correct approach for UPDATE queries in TypeORM QueryBuilder.
     */
    async revokeAllExceptCurrent(userId: string, currentSessionId: string): Promise<number> {
        const now = new Date();
        const result = await this.repository
            .createQueryBuilder()
            .update()
            .set({ revokedAt: now, isCurrent: false })
            .where('user_id = :userId', { userId })
            .andWhere('id != :currentSessionId', { currentSessionId })
            .andWhere('revoked_at IS NULL')
            .execute();
        return result.affected || 0;
    }

    /**
     * Revoke a single session (set revokedAt = now, isCurrent = false)
     */
    async revokeSession(sessionId: string): Promise<boolean> {
        const now = new Date();
        const result = await this.repository.update(sessionId, {
            revokedAt: now,
            isCurrent: false,
        } as any);
        return (result.affected || 0) > 0;
    }

    /**
     * Update the last activity timestamp for a session
     */
    async updateLastActivity(sessionId: string): Promise<boolean> {
        const now = new Date();
        const result = await this.repository.update(sessionId, {
            lastActivity: now,
        } as any);
        return (result.affected || 0) > 0;
    }

    /**
     * Hard-delete expired sessions (cleanup job helper)
     */
    async deleteExpired(): Promise<number> {
        const now = new Date();
        const result = await this.repository
            .createQueryBuilder()
            .delete()
            .where('expires_at <= :now', { now })
            .execute();
        return result.affected || 0;
    }
}
