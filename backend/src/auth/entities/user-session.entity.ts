import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { TrackedEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

// FILE: src/auth/entities/user-session.entity.ts
// CHANGE: Now extends TrackedEntity instead of BaseEntity. A session
// legitimately mutates (lastActivity, revokedAt) but should never be
// soft-deletable — the full history of an account's sessions, including
// revoked ones, is itself useful forensic data after a security incident.
// (Fix 4)
// ============================================================================

@Entity('user_sessions')
@Index(['user'])
@Index(['refreshTokenHash'], { unique: true })
@Index(['expiresAt'])
@Index(['lastActivity'])
@Index(['isCurrent'])
export class UserSession extends TrackedEntity {
    @ManyToOne(() => User, (user) => user.sessions, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 255, name: 'refresh_token_hash' })
    refreshTokenHash: string;

    @Column({ type: 'varchar', length: 255, nullable: true, name: 'device_name' })
    deviceName: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true })
    browser: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'operating_system' })
    operatingSystem: string | null;

    @Column({ type: 'text', nullable: true, name: 'user_agent' })
    userAgent: string | null;

    @Column({ type: 'inet', nullable: true, name: 'ip_address' })
    ipAddress: string | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    location: string | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'last_activity' })
    lastActivity: Date | null;

    @Column({ type: 'timestamptz', name: 'expires_at' })
    expiresAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'revoked_at' })
    revokedAt: Date | null;

    @Column({ type: 'boolean', default: true, name: 'is_current' })
    isCurrent: boolean;
}

// ============================================================================
// 24. EMAIL VERIFICATION ENTITY
