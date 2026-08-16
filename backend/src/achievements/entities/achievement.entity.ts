import { Entity, Column, ManyToOne, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity, ReviewStatus } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { AchievementType } from './achievement-type.entity';
import { Competition } from '../../competitions/entities/competition.entity';
import { CompetitionCriteria } from '../../competitions/entities/competition-criteria.entity';
import { Sport } from '../../sports/entities/sport.entity';

export enum MedalResult {
    GOLD = 'gold',
    SILVER = 'silver',
    BRONZE = 'bronze',
    PARTICIPATED = 'participated',
}

@Entity('achievements')
@Index(['athleteProfile'])
@Index(['competition'])
@Index(['competitionCriteria'])
@Index(['sport'])
@Index(['achievementType'])
@Index(['medalResult'])
@Index(['reviewStatus'])
@Index(['reviewedBy'])
@Index(['dateAwarded'])
@Index(['year'])
export class Achievement extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.achievements, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Competition, (comp) => comp.achievements, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_id' })
    competition: Competition | null;

    @ManyToOne(() => CompetitionCriteria, (crit) => crit.achievements, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_criteria_id' })
    competitionCriteria: CompetitionCriteria | null;

    @ManyToOne(() => Sport, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport | null;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'varchar', length: 50, nullable: true, name: 'medal_result' })
    medalResult: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true })
    category: string | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    issuer: string | null;

    @Column({ type: 'int', nullable: true })
    month: number | null;

    @Column({ type: 'int', nullable: true })
    year: number | null;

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
