import { Entity, Column, ManyToOne, JoinColumn, Index, Unique } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { CoachProfile } from './coach-profile.entity';
import { AdminProfile } from '../../sports-administrators/entities/admin-profile.entity';

// FILE: src/coaches/entities/coach-sport.entity.ts
// CHANGE:
//   - sport relation changed CASCADE -> RESTRICT, consistent with the same
//     "never hard-delete a Sport while referenced" rule applied throughout.
//     (Fix 8)
// ============================================================================

@Entity('coach_sports')
@Unique(['coachProfile', 'sport'])
@Index(['coachProfile'])
@Index(['sport'])
@Index('idx_one_active_coach_per_sport', ['sport'], { unique: true, where: 'is_active = true' })
export class CoachSport extends BaseEntity {
    @ManyToOne(() => CoachProfile, (profile) => profile.coachSports, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'coach_profile_id' })
    coachProfile: CoachProfile;

    @ManyToOne(() => Sport, (sport) => sport.coachSports, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @Column({ type: 'timestamptz', name: 'start_date' })
    startDate: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'end_date' })
    endDate: Date | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @Column({ type: 'boolean', default: false, name: 'is_primary' })
    isPrimary: boolean;

    @ManyToOne(() => AdminProfile, (admin) => admin.assignedCoachSports, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'assigned_by' })
    assignedBy: AdminProfile | null;
}

// ============================================================================
// 13. ADMIN PROFILE ENTITY
