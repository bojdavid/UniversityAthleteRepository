import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { EmailVerification } from '../entities/email-verification.entity';

@Injectable()
export class EmailVerificationRepository extends BaseRepository<EmailVerification> {
    constructor(
        @InjectRepository(EmailVerification)
        repository: Repository<EmailVerification>,
    ) {
        super(repository);
    }

    /**
     * Find all email verifications for a user
     */
    async findByUser(userId: string, relations?: string[]): Promise<EmailVerification[]> {
        return this.findAll({
            where: { user: { id: userId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find an email verification record by its plain token value
     */
    async findByToken(token: string, relations?: string[]): Promise<EmailVerification | null> {
        return this.findOne({ token } as any, relations);
    }

    /**
     * Find a valid (not yet used and not expired) verification record by token.
     * Both conditions are enforced here so no caller needs to re-check.
     */
    async findValidByToken(token: string, relations?: string[]): Promise<EmailVerification | null> {
        const now = new Date();

        const qb = this.repository
            .createQueryBuilder('verification')
            .where('verification.token = :token', { token })
            .andWhere('verification.verifiedAt IS NULL')
            .andWhere('verification.expiresAt > :now', { now });

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`verification.${relation}`, relation);
            });
        }

        return qb.getOne();
    }

    /**
     * Find pending (not yet verified) verifications for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug where 'verification.user.id' does not auto-join.
     */
    async findPendingByUser(userId: string, relations?: string[]): Promise<EmailVerification[]> {
        const qb = this.repository
            .createQueryBuilder('verification')
            .leftJoin('verification.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('verification.verifiedAt IS NULL')
            .orderBy('verification.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`verification.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find expired (past expiresAt and not verified) verification records
     */
    async findExpired(relations?: string[]): Promise<EmailVerification[]> {
        const now = new Date();

        const qb = this.repository
            .createQueryBuilder('verification')
            .where('verification.expiresAt <= :now', { now })
            .andWhere('verification.verifiedAt IS NULL')
            .orderBy('verification.expiresAt', 'ASC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`verification.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find verified records for a user (verifiedAt IS NOT NULL).
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async findVerifiedByUser(userId: string, relations?: string[]): Promise<EmailVerification[]> {
        const qb = this.repository
            .createQueryBuilder('verification')
            .leftJoin('verification.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('verification.verifiedAt IS NOT NULL')
            .orderBy('verification.verifiedAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`verification.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Mark a verification record as used (set verifiedAt = now).
     */
    async markAsVerified(verificationId: string): Promise<boolean> {
        const now = new Date();
        const result = await this.repository.update(verificationId, {
            verifiedAt: now,
        } as any);
        return (result.affected || 0) > 0;
    }

    /**
     * Check whether a token is currently valid (not used and not expired)
     */
    async isTokenValid(token: string): Promise<boolean> {
        const now = new Date();
        const count = await this.repository
            .createQueryBuilder('verification')
            .where('verification.token = :token', { token })
            .andWhere('verification.verifiedAt IS NULL')
            .andWhere('verification.expiresAt > :now', { now })
            .getCount();
        return count > 0;
    }

    /**
     * Count pending verifications for a user.
     * Uses an explicit JOIN on user to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async countPendingByUser(userId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('verification')
            .leftJoin('verification.user', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('verification.verifiedAt IS NULL')
            .getCount();
    }

    /**
     * Hard-delete expired verification records (cleanup job helper).
     */
    async deleteExpired(): Promise<number> {
        const now = new Date();
        const result = await this.repository
            .createQueryBuilder()
            .delete()
            .where('expires_at <= :now', { now })
            .andWhere('verified_at IS NULL')
            .execute();
        return result.affected || 0;
    }

    /**
     * Hard-delete all pending verifications for a user (e.g. before issuing a new one).
     */
    async deletePendingByUser(userId: string): Promise<number> {
        const result = await this.repository
            .createQueryBuilder()
            .delete()
            .where('user_id = :userId', { userId })
            .andWhere('verified_at IS NULL')
            .execute();
        return result.affected || 0;
    }
}
