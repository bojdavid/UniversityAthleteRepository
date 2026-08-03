import { Entity, Column, ManyToOne, JoinColumn, Index, Unique } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { FormField } from './form-field.entity';

// FILE: src/registration-forms/entities/form-response.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT.
//   - formField relation changed CASCADE -> RESTRICT.
//   Together these mean an athlete's submitted answers can never be
//   destroyed as a side effect of deleting the athlete's profile, a coach's
//   account, a form, or a field — the delete is rejected instead. (Fix 1)
// ============================================================================

@Entity('form_responses')
@Unique(['athleteProfile', 'formField'])
@Index(['athleteProfile'])
@Index(['formField'])
export class FormResponse extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.formResponses, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => FormField, (field) => field.responses, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'form_field_id' })
    formField: FormField;

    @Column({ type: 'text', nullable: true })
    value: string | null;

    @Column({ type: 'varchar', length: 500, nullable: true, name: 'file_path' })
    filePath: string | null;
}

// ============================================================================
// 18. ACHIEVEMENT TYPE (Lookup)
