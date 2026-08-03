import { Entity, Column, ManyToOne, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity, ReviewStatus } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { AchievementType } from './achievement-type.entity';
import { Competition } from '../../competitions/entities/competition.entity';

// FILE: src/achievements/entities/achievement.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT. An athlete's
//     achievements must never be destroyed as a side effect of deleting the
//     athlete's account. (Fix 1)
//   - metadata / GIN index REMOVED. title, description, category, issuer,
//     dateAwarded, and achievementType already cover everything the SRS
//     asks for; nothing in scope reads or writes arbitrary extra data here.
//     (Fix, Optional #2)
// ============================================================================

@Entity('achievements')
@Index(['athleteProfile'])
@Index(['competition'])
@Index(['achievementType'])
@Index(['reviewStatus'])
@Index(['reviewedBy'])
@Index(['dateAwarded'])
export class Achievement extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.achievements, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Competition, (comp) => comp.achievements, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_id' })
    competition: Competition | null;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true })
    category: string | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    issuer: string | null;

    @Column({ type: 'date', nullable: true, name: 'date_awarded' })
    dateAwarded: Date | null;

    @ManyToOne(() => AchievementType, (type) => type.achievements, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'achievement_type_id' })
    achievementType: AchievementType | null;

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
}

// ============================================================================
// 20. COMPETITION ENTITY
