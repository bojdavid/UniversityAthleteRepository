import { Entity, Column, ManyToOne, OneToMany, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { CompetitionLevel } from '../../sports/entities/competition-level.entity';
import { CompetitionCategory } from '../../sports/entities/competition-category.entity';
import { CompetitionType } from './competition-type.entity';
import { Competition } from './competition.entity';
import { Achievement } from '../../achievements/entities/achievement.entity';

@Entity('competition_criteria')
@Index(['sport'])
@Index(['competitionType'])
@Index(['year'])
@Index(['isActive'])
export class CompetitionCriteria extends BaseEntity {
    @Column({ type: 'varchar', length: 255 })
    name: string;

    @ManyToOne(() => CompetitionType, (type) => type.competitionCriteria, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'competition_type_id' })
    competitionType: CompetitionType;

    @ManyToOne(() => Sport, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @ManyToOne(() => CompetitionLevel, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_level_id' })
    competitionLevel: CompetitionLevel | null;

    @ManyToOne(() => CompetitionCategory, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_category_id' })
    competitionCategory: CompetitionCategory | null;

    @Column({ type: 'int' })
    year: number;

    @Column({ type: 'int', nullable: true })
    month: number | null;

    @Column({ type: 'date', nullable: true, name: 'start_date' })
    startDate: Date | null;

    @Column({ type: 'date', nullable: true, name: 'end_date' })
    endDate: Date | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    location: string | null;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'created_by' })
    createdBy: User | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'updated_by' })
    updatedBy: User | null;

    @OneToMany(() => Competition, (comp) => comp.competitionCriteria)
    competitions: Competition[];

    @OneToMany(() => Achievement, (ach) => ach.competitionCriteria)
    achievements: Achievement[];
}
