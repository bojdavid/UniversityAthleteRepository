import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Achievement } from './achievement.entity';

// FILE: src/achievements/entities/achievement-type.entity.ts
// CHANGE: No structural changes.
// ============================================================================

@Entity('achievement_types')
@Index(['name'], { unique: true })
export class AchievementType extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => Achievement, (ach) => ach.achievementType)
    achievements: Achievement[];
}

// ============================================================================
// 19. ACHIEVEMENT ENTITY
