import { Entity, Column, ManyToOne, OneToMany, JoinColumn, Unique } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Faculty } from '../../faculties/entities/faculty.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';

// FILE: src/departments/entities/department.entity.ts
// CHANGE: No structural changes. NOTE: AthleteProfile.faculty is kept in sync
// with this entity's faculty via a database trigger — see
// migrations/AddFacultyDepartmentSyncTrigger.ts (Fix 6).
// ============================================================================

@Entity('departments')
@Unique(['faculty', 'code'])
export class Department extends BaseEntity {
    @ManyToOne(() => Faculty, (faculty) => faculty.departments, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'faculty_id' })
    faculty: Faculty;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 50 })
    code: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @OneToMany(() => AthleteProfile, (profile) => profile.department)
    athleteProfiles: AthleteProfile[];
}

// ============================================================================
// 4. SPORT ENTITY
