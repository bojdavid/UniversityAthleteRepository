import { Entity, Column, OneToOne, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { AthleteProfile } from './athlete-profile.entity';

// FILE: src/athletes/entities/athlete-statistics.entity.ts
// CHANGE: No structural changes. See updated doc comment below regarding
// atomic increments (Fix, Optional #4) — no @VersionColumn added here;
// optimistic locking is the wrong tool for a concurrently-incremented
// counter. Use repository.increment() instead of read-modify-write.
// ============================================================================

/**
 * READ-ONLY AGGREGATE ENTITY
 *
 * This entity stores denormalized statistics for fast dashboard reads.
 * DO NOT manually modify these fields in application code.
 *
 * Updates should be performed by:
 *   - Database triggers on competitions/achievements tables
 *   - Scheduled background jobs (e.g., nightly recalculation)
 *   - Domain event handlers listening to CompetitionApproved / AchievementApproved events
 *
 * IMPORTANT: When updating counters from event handlers, use atomic
 * increment operations (repository.increment()) rather than read-modify-write
 * (find, mutate in JS, save()), to avoid lost updates when concurrent events
 * affect the same athlete's row.
 *
 * Manual edits risk data inconsistency with the source tables.
 */
@Entity('athlete_statistics')
@Index(['athleteProfile'], { unique: true })
@Index(['totalPoints'])
@Index(['competitionsCount'])
export class AthleteStatistics extends BaseEntity {
    @OneToOne(() => AthleteProfile, (profile) => profile.statistics, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @Column({ type: 'int', default: 0, name: 'competitions_count' })
    competitionsCount: number;

    @Column({ type: 'int', default: 0, name: 'achievements_count' })
    achievementsCount: number;

    @Column({ type: 'int', default: 0, name: 'gold_medals' })
    goldMedals: number;

    @Column({ type: 'int', default: 0, name: 'silver_medals' })
    silverMedals: number;

    @Column({ type: 'int', default: 0, name: 'bronze_medals' })
    bronzeMedals: number;

    @Column({ type: 'int', default: 0, name: 'championships_won' })
    championshipsWon: number;

    @Column({ type: 'int', default: 0, name: 'total_points' })
    totalPoints: number;

    @Column({ type: 'int', default: 0, name: 'captaincy_count' })
    captaincyCount: number;

    @Column({ type: 'date', nullable: true, name: 'first_competition_date' })
    firstCompetitionDate: Date | null;

    @Column({ type: 'date', nullable: true, name: 'last_competition_date' })
    lastCompetitionDate: Date | null;
}

// ============================================================================
// 10. CAPTAIN HISTORY ENTITY
