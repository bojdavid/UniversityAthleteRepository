import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Department } from '../../departments/entities/department.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';

// FILE: src/faculties/entities/faculty.entity.ts
// CHANGE: No structural changes. Lookup table preserved.
// ============================================================================

@Entity('faculties')
@Index(['code'], { unique: true })
export class Faculty extends BaseEntity {
    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 50, unique: true })
    code: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @OneToMany(() => Department, (dept) => dept.faculty)
    departments: Department[];

    @OneToMany(() => AthleteProfile, (profile) => profile.faculty)
    athleteProfiles: AthleteProfile[];
}

// ============================================================================
// 3. DEPARTMENT ENTITY
