import { Entity, Column, OneToMany, OneToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { CoachSport } from '../../coaches/entities/coach-sport.entity';
import { Document } from '../../documents/entities/document.entity';

// FILE: src/sports-administrators/entities/admin-profile.entity.ts
// CHANGE: No structural changes. (Class/table names unchanged — see
// UserRole.SPORTS_ADMIN above for the enum value rename; AdminProfile as a
// class name is fine as shorthand, matching the dissertation's own use of
// "SportsAdministrator" as a class name.)
// ============================================================================

@Entity('admin_profiles')
@Index(['user'], { unique: true })
@Index(['staffId'], { unique: true, where: '"deleted_at" IS NULL' })
export class AdminProfile extends BaseEntity {
    @OneToOne(() => User, (user) => user.adminProfile, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 100, name: 'first_name' })
    firstName: string;

    @Column({ type: 'varchar', length: 100, name: 'last_name' })
    lastName: string;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'other_name' })
    otherName: string | null;

    @Column({ type: 'varchar', length: 50, nullable: true, name: 'phone_number' })
    phoneNumber: string | null;

    @Column({ type: 'varchar', length: 500, nullable: true, name: 'profile_photo' })
    profilePhoto: string | null;

    @Column({ type: 'varchar', length: 100, name: 'staff_id' })
    staffId: string;

    @Column({ type: 'varchar', length: 255 })
    position: string;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => AthleteProfile, (profile) => profile.verifiedBy)
    verifiedAthletes: AthleteProfile[];

    @OneToMany(() => CoachSport, (cs) => cs.assignedBy)
    assignedCoachSports: CoachSport[];

    @OneToMany(() => Document, (doc) => doc.verifiedBy)
    verifiedDocuments: Document[];
}

// ============================================================================
// 14. REGISTRATION FORM ENTITY
