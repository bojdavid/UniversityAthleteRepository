import { Entity, Column, OneToMany, OneToOne, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity, Gender, VerificationStatus } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { CaptainHistory } from '../../athletes/entities/captain-history.entity';
import { CoachSport } from './coach-sport.entity';
import { RegistrationForm } from '../../registration-forms/entities/registration-form.entity';

// FILE: src/coaches/entities/coach-profile.entity.ts
// CHANGE: No structural changes in this revision.
// ============================================================================

@Entity('coach_profiles')
@Index(['user'], { unique: true })
@Index(['staffId'], { unique: true, where: '"deleted_at" IS NULL' })
export class CoachProfile extends BaseEntity {
    @OneToOne(() => User, (user) => user.coachProfile, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 100, name: 'first_name' })
    firstName: string;

    @Column({ type: 'varchar', length: 100, name: 'last_name' })
    lastName: string;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'other_name' })
    otherName: string | null;

    @Column({ type: 'varchar', length: 50, nullable: true, name: 'phone_number' })
    phoneNumber: string | null;

    @Column({ type: 'jsonb', nullable: true, name: 'social_handles' })
    socialHandles: Record<string, string> | null;

    @Column({ type: 'enum', enum: Gender, nullable: true })
    gender: Gender | null;

    @Column({ type: 'date', nullable: true, name: 'date_of_birth' })
    dateOfBirth: Date | null;

    @Column({ type: 'text', nullable: true })
    biography: string | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    office: string | null;

    @Column({ type: 'varchar', length: 100, name: 'staff_id' })
    staffId: string;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @Column({ type: 'enum', enum: VerificationStatus, default: VerificationStatus.PENDING, name: 'verification_status' })
    verificationStatus: VerificationStatus;

    @VersionColumn()
    version: number;

    @OneToMany(() => CoachSport, (junction) => junction.coachProfile)
    coachSports: CoachSport[];

    @OneToMany(() => RegistrationForm, (form) => form.coachProfile)
    registrationForms: RegistrationForm[];

    @OneToMany(() => CaptainHistory, (history) => history.assignedBy)
    captainHistories: CaptainHistory[];
}

// ============================================================================
// 12. COACH SPORT (Junction)
