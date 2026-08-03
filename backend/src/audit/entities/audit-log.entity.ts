import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { ImmutableEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

// FILE: src/audit/entities/audit-log.entity.ts
// CHANGE: Now extends ImmutableEntity instead of BaseEntity. An audit trail
// must be append-only: it should never be updatable, and never
// soft-deletable (which would let a compromised account or malicious
// insider hide their own actions from the very system meant to record
// them). Cleanup, if ever needed, should be a deliberate, logged,
// DBA-level operation outside the ORM, not an app-level delete. (Fix 4 —
// this was the most severe of the four Critical issues.)
// ============================================================================

@Entity('audit_logs')
@Index(['entityName', 'entityId'])
@Index(['performedBy'])
@Index(['createdAt'])
@Index('idx_audit_logs_old_values', (log: AuditLog) => [log.oldValues])
@Index('idx_audit_logs_new_values', (log: AuditLog) => [log.newValues])
export class AuditLog extends ImmutableEntity {
    @ManyToOne(() => User, (user) => user.auditLogs, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'performed_by' })
    performedBy: User | null;

    @Column({ type: 'varchar', length: 50 })
    action: string;

    @Column({ type: 'varchar', length: 100, name: 'entity_name' })
    entityName: string;

    @Column({ type: 'uuid', name: 'entity_id' })
    entityId: string;

    @Column({ type: 'jsonb', nullable: true, name: 'old_values' })
    oldValues: Record<string, any> | null;

    @Column({ type: 'jsonb', nullable: true, name: 'new_values' })
    newValues: Record<string, any> | null;

    @Column({ type: 'inet', nullable: true, name: 'ip_address' })
    ipAddress: string | null;

    @Column({ type: 'text', nullable: true, name: 'user_agent' })
    userAgent: string | null;

    @Column({ type: 'varchar', length: 10, nullable: true, name: 'request_method' })
    requestMethod: string | null;

    @Column({ type: 'varchar', length: 500, nullable: true, name: 'request_url' })
    requestUrl: string | null;
}

// ============================================================================
// 27. SETTINGS ENTITY
