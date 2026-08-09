import { Entity, Column, OneToMany, OneToOne, Index } from 'typeorm';
import { Exclude } from 'class-transformer';
import { BaseEntity, UserRole, AccountStatus } from '../../common/entities/base.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { CoachProfile } from '../../coaches/entities/coach-profile.entity';
import { AdminProfile } from '../../sports-administrators/entities/admin-profile.entity';
import { RegistrationForm } from '../../registration-forms/entities/registration-form.entity';
import { Document } from '../../documents/entities/document.entity';
import { UserSession } from '../../auth/entities/user-session.entity';
import { EmailVerification } from '../../auth/entities/email-verification.entity';
import { PasswordReset } from '../../auth/entities/password-reset.entity';
import { AuditLog } from '../../audit/entities/audit-log.entity';

// FILE: src/users/entities/user.entity.ts
// ============================================================================

@Entity('users')
@Index(['email'], { unique: true, where: '"deleted_at" IS NULL' })
@Index(['role'])
@Index(['accountStatus'])
@Index(['createdAt'])
export class User extends BaseEntity {
    // Uniqueness is enforced by the partial index on line 18 (where deleted_at IS NULL)
    // so that soft-deleted users can re-register with the same email address.
    @Column({ type: 'varchar', length: 255 })
    email: string;

    @Exclude()
    @Column({ type: 'varchar', length: 255, name: 'password_hash' })
    passwordHash: string;

    @Column({ type: 'enum', enum: UserRole })
    role: UserRole;

    @Column({ type: 'enum', enum: AccountStatus, default: AccountStatus.PENDING_VERIFICATION, name: 'account_status' })
    accountStatus: AccountStatus;

    @Column({ type: 'boolean', default: false, name: 'email_verified' })
    emailVerified: boolean;

    @Column({ type: 'varchar', length: 255, nullable: true, name: 'profile_image_url' })
    profileImageUrl: string | null;

    @Column({ type: 'varchar', length: 255, nullable: true, name: 'profile_image_public_id' })
    profileImagePublicId: string | null;

    @OneToOne(() => AthleteProfile, (profile) => profile.user)
    athleteProfile: AthleteProfile;

    @OneToOne(() => CoachProfile, (profile) => profile.user)
    coachProfile: CoachProfile;

    @OneToOne(() => AdminProfile, (profile) => profile.user)
    adminProfile: AdminProfile;

    @OneToMany(() => UserSession, (session) => session.user)
    sessions: UserSession[];

    @OneToMany(() => EmailVerification, (ev) => ev.user)
    emailVerifications: EmailVerification[];

    @OneToMany(() => PasswordReset, (pr) => pr.user)
    passwordResets: PasswordReset[];

    @OneToMany(() => Document, (doc) => doc.uploadedBy)
    uploadedDocuments: Document[];

    @OneToMany(() => AuditLog, (log) => log.performedBy)
    auditLogs: AuditLog[];

    @OneToMany(() => RegistrationForm, (form) => form.createdBy)
    createdForms: RegistrationForm[];

    @OneToMany(() => RegistrationForm, (form) => form.updatedBy)
    updatedForms: RegistrationForm[];
}

// ============================================================================
// 2. FACULTY ENTITY
