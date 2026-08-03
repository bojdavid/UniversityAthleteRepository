import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Competition } from '../../competitions/entities/competition.entity';

// FILE: src/sports/entities/competition-category.entity.ts
// CHANGE: No structural changes.
// ============================================================================

@Entity('competition_categories')
@Index(['name'], { unique: true })
export class CompetitionCategory extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => Competition, (comp) => comp.competitionCategory)
    competitions: Competition[];
}

// ============================================================================
// 7. ATHLETE PROFILE ENTITY
