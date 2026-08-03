import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { ImmutableEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

// FILE: src/auth/entities/password-reset.entity.ts
// CHANGE: Now extends ImmutableEntity instead of BaseEntity, for the same
// reason as EmailVerification — usedAt already records its one meaningful
// state change. (Fix 4)
// ============================================================================

@Entity('password_resets')
@Index(['user'])
@Index(['hashedToken'], { unique: true })
@Index(['expiresAt'])
export class PasswordReset extends ImmutableEntity {
    @ManyToOne(() => User, (user) => user.passwordResets, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 255, name: 'hashed_token' })
    hashedToken: string;

    @Column({ type: 'timestamptz', name: 'expires_at' })
    expiresAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'used_at' })
    usedAt: Date | null;
}

// ============================================================================
// 26. AUDIT LOG ENTITY
