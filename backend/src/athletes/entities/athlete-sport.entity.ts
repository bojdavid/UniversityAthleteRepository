import { Entity, Column, ManyToOne, JoinColumn, Index, Unique } from 'typeorm';
import { BaseEntity, AthleteSportStatus } from '../../common/entities/base.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { AthleteProfile } from './athlete-profile.entity';

// FILE: src/athletes/entities/athlete-sport.entity.ts
// CHANGE:
//   - sport relation changed CASCADE -> RESTRICT. A Sport should never be
//     hard-deletable while athletes are still members of it; deactivate via
//     Sport.isActive instead. (Fix 8)
//   - metadata / GIN index REMOVED. Nothing in the project's requirements
//     reads or writes arbitrary per-membership data; jerseyNumber, isPrimary,
//     joinedAt, and leftAt already cover everything the SRS asks for. An
//     unused jsonb + GIN index is index-maintenance cost with no benefit.
//     (Fix, Optional #2)
// ============================================================================

@Entity('athlete_sports')
@Unique(['athleteProfile', 'sport'])
@Index(['athleteProfile'])
@Index(['sport'])
export class AthleteSport extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.athleteSports, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Sport, (sport) => sport.athleteSports, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @Column({ type: 'boolean', default: false, name: 'is_primary' })
    isPrimary: boolean;

    @Column({ type: 'timestamptz', name: 'joined_at' })
    joinedAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'left_at' })
    leftAt: Date | null;

    @Column({ type: 'enum', enum: AthleteSportStatus, default: AthleteSportStatus.ACTIVE })
    status: AthleteSportStatus;
}

// ============================================================================
// 9. ATHLETE STATISTICS ENTITY
