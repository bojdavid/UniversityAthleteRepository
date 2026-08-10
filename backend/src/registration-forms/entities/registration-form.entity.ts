import { Entity, Column, ManyToOne, OneToMany, ManyToMany, JoinTable, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity, RegistrationFormStatus } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { CoachProfile } from '../../coaches/entities/coach-profile.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { FormField } from './form-field.entity';
import { FormResponse } from './form-response.entity';

// FILE: src/registration-forms/entities/registration-form.entity.ts
// CHANGE:
//   - coachProfile relation changed CASCADE -> RESTRICT. Deleting a coach's
//     account must never silently destroy their forms (and, transitively,
//     every athlete's submitted responses). Use RegistrationFormStatus.
//     ARCHIVED instead of deleting a form that has real submissions. (Fix 1)
// ============================================================================

@Entity('registration_forms')
@Index(['coachProfile'])
@Index(['sport'])
@Index(['status'])
@Index(['submissionDeadline'])
export class RegistrationForm extends BaseEntity {
    @ManyToOne(() => CoachProfile, (profile) => profile.registrationForms, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'coach_profile_id' })
    coachProfile: CoachProfile;

    @ManyToOne(() => Sport, (sport) => sport.registrationForms, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport | null;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @Column({ type: 'boolean', default: true, name: 'is_required' })
    isRequired: boolean;

    @Column({ type: 'boolean', default: true, name: 'is_for_all_athletes' })
    isForAllAthletes: boolean;

    @ManyToMany(() => AthleteProfile)
    @JoinTable({
        name: 'registration_form_targets',
        joinColumn: { name: 'form_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'athlete_id', referencedColumnName: 'id' }
    })
    targetedAthletes: AthleteProfile[];

    @Column({ type: 'enum', enum: RegistrationFormStatus, default: RegistrationFormStatus.DRAFT, name: 'status' })
    status: RegistrationFormStatus;

    @Column({ type: 'timestamptz', nullable: true, name: 'submission_deadline' })
    submissionDeadline: Date | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'published_at' })
    publishedAt: Date | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'closed_at' })
    closedAt: Date | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'created_by' })
    createdBy: User | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'updated_by' })
    updatedBy: User | null;

    @VersionColumn()
    version: number;

    // CASCADE is intentional and safe here: a FormField has no independent
    // meaning without its parent form (composition, not reference), so fields
    // should be deletable along with a form or during form editing.
    // Data-loss protection for anything an athlete has actually submitted
    // lives one level down, on FormResponse.formField (RESTRICT below) — that
    // constraint is what actually blocks deleting a form/field that has real
    // submitted responses, causing the whole delete to fail rather than
    // silently cascading through to destroyed FormResponse rows. (Fix 9)
    @OneToMany(() => FormField, (field) => field.form, { cascade: true })
    fields: FormField[];
}

// ============================================================================
// 15. FORM FIELD TYPE (Lookup)
