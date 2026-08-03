import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { ImmutableEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

// FILE: src/auth/entities/email-verification.entity.ts
// CHANGE: Now extends ImmutableEntity instead of BaseEntity. This is a
// short-lived, single-purpose token; verifiedAt already records its one
// meaningful state change, so no separate updatedAt tracking is needed, and
// it should never be soft-deletable. (Fix 4)
// ============================================================================

@Entity('email_verifications')
@Index(['user'])
@Index(['token'], { unique: true })
@Index(['expiresAt'])
export class EmailVerification extends ImmutableEntity {
    @ManyToOne(() => User, (user) => user.emailVerifications, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 255 })
    token: string;

    @Column({ type: 'timestamptz', name: 'expires_at' })
    expiresAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'verified_at' })
    verifiedAt: Date | null;
}

// ============================================================================
// 25. PASSWORD RESET ENTITY
