import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository, PaginatedResult, PaginationOptions } from '../../common/database/base.repository';
import { AuditLog } from '../entities/audit-log.entity';

/**
 * Allowed JSONB field names that may be queried by findByOldValue / findByNewValue.
 * Keeping a whitelist is the safe approach: audit log JSON structure is fixed by
 * the application itself, so there is no legitimate reason to query arbitrary field
 * names supplied by a caller.
 */
const ALLOWED_JSONB_FIELDS = new Set([
    'id', 'email', 'role', 'accountStatus', 'emailVerified',
    'verificationStatus', 'reviewStatus', 'status', 'isActive',
    'firstName', 'lastName', 'matricNumber', 'staffId',
]);

@Injectable()
export class AuditLogRepository extends BaseRepository<AuditLog> {
    constructor(
        @InjectRepository(AuditLog)
        repository: Repository<AuditLog>,
    ) {
        super(repository);
    }

    /**
     * Find audit logs by user
     */
    async findByUser(userId: string, relations?: string[]): Promise<AuditLog[]> {
        return this.findAll({
            where: { performedBy: { id: userId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find audit logs by entity
     */
    async findByEntity(entityName: string, entityId: string, relations?: string[]): Promise<AuditLog[]> {
        return this.findAll({
            where: {
                entityName,
                entityId,
            } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find audit logs by entity name
     */
    async findByEntityName(entityName: string, relations?: string[]): Promise<AuditLog[]> {
        return this.findAll({
            where: { entityName } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find audit logs by action
     */
    async findByAction(action: string, relations?: string[]): Promise<AuditLog[]> {
        return this.findAll({
            where: { action } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find audit logs by IP address
     */
    async findByIpAddress(ipAddress: string, relations?: string[]): Promise<AuditLog[]> {
        return this.findAll({
            where: { ipAddress } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find audit logs by date range
     */
    async findByDateRange(startDate: Date, endDate: Date, relations?: string[]): Promise<AuditLog[]> {
        const qb = this.repository
            .createQueryBuilder('audit')
            .where('audit.createdAt >= :startDate', { startDate })
            .andWhere('audit.createdAt <= :endDate', { endDate })
            .orderBy('audit.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`audit.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find audit logs by user and entity
     */
    async findByUserAndEntity(userId: string, entityName: string, entityId: string, relations?: string[]): Promise<AuditLog[]> {
        return this.repository.find({
            where: {
                performedBy: { id: userId } as any,
                entityName,
                entityId,
            },
            relations: relations as any,
            order: { createdAt: 'DESC' },
        });
    }

    /**
     * Find audit logs by user and action
     */
    async findByUserAndAction(userId: string, action: string, relations?: string[]): Promise<AuditLog[]> {
        return this.repository.find({
            where: {
                performedBy: { id: userId } as any,
                action,
            },
            relations: relations as any,
            order: { createdAt: 'DESC' },
        });
    }

    /**
     * Find audit logs by request method
     */
    async findByRequestMethod(requestMethod: string, relations?: string[]): Promise<AuditLog[]> {
        return this.findAll({
            where: { requestMethod } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find recent audit logs
     */
    async findRecent(limit: number = 50, relations?: string[]): Promise<AuditLog[]> {
        return this.repository.find({
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }

    /**
     * Search audit logs by entity or action
     */
    async search(searchTerm: string, limit: number = 50): Promise<AuditLog[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;

        return this.repository
            .createQueryBuilder('audit')
            .where('LOWER(audit.entityName) LIKE :pattern', { pattern })
            .orWhere('LOWER(audit.action) LIKE :pattern', { pattern })
            .orWhere('LOWER(audit.entityId) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('audit.createdAt', 'DESC')
            .getMany();
    }

    /**
     * Find paginated audit logs with optional filters
     */
    async findPaginated(
        options: PaginationOptions,
        filters?: {
            userId?: string;
            entityName?: string;
            action?: string;
            startDate?: Date;
            endDate?: Date;
        },
    ): Promise<PaginatedResult<AuditLog>> {
        const { page, limit, sortBy = 'createdAt', sortOrder = 'DESC' } = options;
        const skip = (page - 1) * limit;

        const qb = this.repository
            .createQueryBuilder('audit')
            .leftJoinAndSelect('audit.performedBy', 'performedBy');

        if (filters?.userId) {
            qb.andWhere('performedBy.id = :userId', { userId: filters.userId });
        }
        if (filters?.entityName) {
            qb.andWhere('audit.entityName = :entityName', { entityName: filters.entityName });
        }
        if (filters?.action) {
            qb.andWhere('audit.action = :action', { action: filters.action });
        }
        if (filters?.startDate) {
            qb.andWhere('audit.createdAt >= :startDate', { startDate: filters.startDate });
        }
        if (filters?.endDate) {
            qb.andWhere('audit.createdAt <= :endDate', { endDate: filters.endDate });
        }

        const [items, total] = await qb
            .orderBy(`audit.${sortBy}`, sortOrder)
            .skip(skip)
            .take(limit)
            .getManyAndCount();

        return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    /**
     * Count audit logs by user
     */
    async countByUser(userId: string): Promise<number> {
        return this.count({ performedBy: { id: userId } } as any);
    }

    /**
     * Count audit logs by entity
     */
    async countByEntity(entityName: string, entityId: string): Promise<number> {
        return this.count({
            entityName,
            entityId,
        } as any);
    }

    /**
     * Count audit logs by action
     */
    async countByAction(action: string): Promise<number> {
        return this.count({ action } as any);
    }

    /**
     * Find entity history (all changes to a specific entity)
     */
    async findEntityHistory(entityName: string, entityId: string, relations?: string[]): Promise<AuditLog[]> {
        return this.findByEntity(entityName, entityId, relations);
    }

    /**
     * Find user activity for a date range.
     * Uses an explicit JOIN on performedBy to avoid the TypeORM QueryBuilder
     * dot-notation bug where 'audit.performedBy.id = :id' does not auto-join.
     */
    async findUserActivityByDateRange(
        userId: string,
        startDate: Date,
        endDate: Date,
        relations?: string[],
    ): Promise<AuditLog[]> {
        const qb = this.repository
            .createQueryBuilder('audit')
            .leftJoin('audit.performedBy', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('audit.createdAt >= :startDate', { startDate })
            .andWhere('audit.createdAt <= :endDate', { endDate })
            .orderBy('audit.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`audit.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find logs where a specific JSONB field had a given old value.
     * Only whitelisted field names are permitted to prevent SQL injection via
     * template string interpolation. Uses PostgreSQL's parameterised JSONB
     * text-equality operator (->>).
     *
     * @throws {Error} if fieldName is not in the allowed set
     */
    async findByOldValue(fieldName: string, value: any, relations?: string[]): Promise<AuditLog[]> {
        if (!ALLOWED_JSONB_FIELDS.has(fieldName)) {
            throw new Error(`AuditLogRepository.findByOldValue: field '${fieldName}' is not queryable`);
        }

        const qb = this.repository
            .createQueryBuilder('audit')
            .where(`audit.oldValues ->> :fieldName = :value`, {
                fieldName,
                value: String(value),
            })
            .orderBy('audit.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`audit.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Find logs where a specific JSONB field has a given new value.
     * Same whitelist restriction as findByOldValue.
     *
     * @throws {Error} if fieldName is not in the allowed set
     */
    async findByNewValue(fieldName: string, value: any, relations?: string[]): Promise<AuditLog[]> {
        if (!ALLOWED_JSONB_FIELDS.has(fieldName)) {
            throw new Error(`AuditLogRepository.findByNewValue: field '${fieldName}' is not queryable`);
        }

        const qb = this.repository
            .createQueryBuilder('audit')
            .where(`audit.newValues ->> :fieldName = :value`, {
                fieldName,
                value: String(value),
            })
            .orderBy('audit.createdAt', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`audit.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Detect whether a user has exceeded an action-frequency threshold.
     * Uses an explicit JOIN on performedBy to avoid the TypeORM QueryBuilder
     * dot-notation bug.
     */
    async findSuspiciousActivity(
        userId: string,
        minutesAgo: number = 5,
        threshold: number = 10,
    ): Promise<boolean> {
        const cutoffTime = new Date();
        cutoffTime.setMinutes(cutoffTime.getMinutes() - minutesAgo);

        const count = await this.repository
            .createQueryBuilder('audit')
            .leftJoin('audit.performedBy', 'user')
            .where('user.id = :userId', { userId })
            .andWhere('audit.createdAt >= :cutoffTime', { cutoffTime })
            .getCount();

        return count >= threshold;
    }

    /**
     * Get per-action statistics for a specific entity
     */
    async getEntityActionStats(entityName: string, entityId: string): Promise<Record<string, number>> {
        const results = await this.repository
            .createQueryBuilder('audit')
            .select('audit.action', 'action')
            .addSelect('COUNT(*)', 'count')
            .where('audit.entityName = :entityName', { entityName })
            .andWhere('audit.entityId = :entityId', { entityId })
            .groupBy('audit.action')
            .getRawMany();

        const stats: Record<string, number> = {};
        results.forEach((result) => {
            stats[result.action] = parseInt(result.count, 10);
        });

        return stats;
    }
}
