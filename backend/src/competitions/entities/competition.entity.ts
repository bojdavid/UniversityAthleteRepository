import { Entity, Column, ManyToOne, OneToMany, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity, ReviewStatus } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { CompetitionLevel } from '../../sports/entities/competition-level.entity';
import { CompetitionCategory } from '../../sports/entities/competition-category.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { Achievement } from '../../achievements/entities/achievement.entity';

// FILE: src/competitions/entities/competition.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT. An athlete's
//     competition history must never be destroyed as a side effect of
//     deleting the athlete's account. (Fix 1)
//   - metadata / GIN index REMOVED, for the same reason as Achievement above:
//     nothing in scope reads or writes arbitrary extra data here. (Fix,
//     Optional #2)
// ============================================================================

@Entity('competitions')
@Index(['athleteProfile'])
@Index(['sport'])
@Index(['competitionLevel'])
@Index(['competitionCategory'])
@Index(['reviewStatus'])
@Index(['reviewedBy'])
@Index(['eventDate'])
export class Competition extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.competitions, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Sport, (sport) => sport.competitions, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'date', nullable: true, name: 'event_date' })
    eventDate: Date | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    location: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'result_position' })
    resultPosition: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'result_time_score' })
    resultTimeScore: string | null;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @ManyToOne(() => CompetitionLevel, (level) => level.competitions, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_level_id' })
    competitionLevel: CompetitionLevel | null;

    @ManyToOne(() => CompetitionCategory, (cat) => cat.competitions, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_category_id' })
    competitionCategory: CompetitionCategory | null;

    @Column({ type: 'enum', enum: ReviewStatus, default: ReviewStatus.PENDING, name: 'review_status' })
    reviewStatus: ReviewStatus;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'reviewed_by' })
    reviewedBy: User | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'reviewed_at' })
    reviewedAt: Date | null;

    @Column({ type: 'text', nullable: true, name: 'review_comments' })
    reviewComments: string | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'created_by' })
    createdBy: User | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'updated_by' })
    updatedBy: User | null;

    @VersionColumn()
    version: number;

    @OneToMany(() => Achievement, (ach) => ach.competition)
    achievements: Achievement[];
}

// ============================================================================
// 21. DOCUMENT TYPE (Lookup)
