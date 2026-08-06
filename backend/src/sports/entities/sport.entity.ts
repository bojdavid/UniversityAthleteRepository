import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { AthleteSport } from '../../athletes/entities/athlete-sport.entity';
import { CaptainHistory } from '../../athletes/entities/captain-history.entity';
import { CoachSport } from '../../coaches/entities/coach-sport.entity';
import { RegistrationForm } from '../../registration-forms/entities/registration-form.entity';
import { Competition } from '../../competitions/entities/competition.entity';

// FILE: src/sports/entities/sport.entity.ts
// CHANGE:
//   - A Sport can never be hard-deleted while anything still references it
//     (athletes, coaches, captaincy history, or competitions). Deactivate via
//     isActive instead. See onDelete policy on the relations that point here
//     (AthleteSport, CoachSport, CaptainHistory, Competition — all RESTRICT).
//     (Fix 8)
// ============================================================================

@Entity('sports')
@Index(['name'], { unique: true })
@Index(['slug'], { unique: true })
export class Sport extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    slug: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'text', nullable: true })
    rules: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => AthleteSport, (junction) => junction.sport)
    athleteSports: AthleteSport[];

    @OneToMany(() => CoachSport, (junction) => junction.sport)
    coachSports: CoachSport[];

    @OneToMany(() => RegistrationForm, (form) => form.sport)
    registrationForms: RegistrationForm[];

    @OneToMany(() => CaptainHistory, (history) => history.sport)
    captainHistories: CaptainHistory[];

    @OneToMany(() => Competition, (comp) => comp.sport)
    competitions: Competition[];
}

// ============================================================================
// 5. COMPETITION LEVEL (Lookup)
