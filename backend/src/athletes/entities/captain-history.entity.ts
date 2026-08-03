import { Entity, Column, ManyToOne, JoinColumn, Index, Unique, VersionColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { AthleteProfile } from './athlete-profile.entity';
import { CoachProfile } from '../../coaches/entities/coach-profile.entity';

// FILE: src/athletes/entities/captain-history.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT. Per the SRS, a
//     replaced captain must retain "Previous Team Captain" on their profile;
//     the record must never be destroyed as a side effect of deleting an
//     unrelated row. (Fix 1)
//   - sport relation changed CASCADE -> RESTRICT, for the same reason: a
//     Sport being hard-deleted must not silently destroy captaincy history.
//     (Fix 8)
//   - ADDED a partial unique index on sport where isCurrent = true, so the
//     database itself enforces "one current captain per sport" instead of
//     relying entirely on application code. Replaces the old plain
//     (sport, isCurrent) index, which offered the same query performance
//     without the uniqueness guarantee. (Fix 3)
//   - ADDED @VersionColumn() for optimistic locking, consistent with other
//     reviewable/editable entities in the schema. (Fix, Optional #4)
// ============================================================================

@Entity('captain_histories')
@Unique(['athleteProfile', 'sport', 'startDate'])
@Index(['athleteProfile'])
@Index(['sport'])
@Index(['isCurrent'])
@Index(['endDate'])
@Index(['sport'], { unique: true, where: '"is_current" = true' })
export class CaptainHistory extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.captainHistories, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Sport, (sport) => sport.captainHistories, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @ManyToOne(() => CoachProfile, (profile) => profile.captainHistories, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'assigned_by' })
    assignedBy: CoachProfile | null;

    @Column({ type: 'timestamptz', name: 'start_date' })
    startDate: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'end_date' })
    endDate: Date | null;

    @Column({ type: 'boolean', default: true, name: 'is_current' })
    isCurrent: boolean;

    @Column({ type: 'text', nullable: true })
    notes: string | null;

    @VersionColumn()
    version: number;
}

// ============================================================================
// 11. COACH PROFILE ENTITY
