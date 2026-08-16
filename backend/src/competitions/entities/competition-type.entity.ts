import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { CompetitionCriteria } from './competition-criteria.entity';
import { Competition } from './competition.entity';

export enum CompetitionTypeCode {
    NUGA = 'NUGA',
    FISU = 'FISU',
    WAUG = 'WAUG',
    NATIONALS = 'NATIONALS',
    INTERFACULTY = 'INTERFACULTY',
    INTERHALL = 'INTERHALL',
    BILATERALS = 'BILATERALS',
    OTHER = 'OTHER',
}

@Entity('competition_types')
@Index(['code'], { unique: true })
export class CompetitionType extends BaseEntity {
    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Column({ type: 'varchar', length: 50, unique: true })
    code: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => CompetitionCriteria, (crit) => crit.competitionType)
    competitionCriteria: CompetitionCriteria[];

    @OneToMany(() => Competition, (comp) => comp.competitionType)
    competitions: Competition[];
}
