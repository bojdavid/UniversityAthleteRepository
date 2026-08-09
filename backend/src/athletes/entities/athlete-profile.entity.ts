import { Entity, Column, ManyToOne, OneToMany, OneToOne, JoinColumn, Index, Check, VersionColumn, BeforeInsert } from 'typeorm';
import { BaseEntity, Gender, VerificationStatus, generateVerificationId } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Faculty } from '../../faculties/entities/faculty.entity';
import { Department } from '../../departments/entities/department.entity';
import { AthleteSport } from './athlete-sport.entity';
import { AthleteStatistics } from './athlete-statistics.entity';
import { CaptainHistory } from './captain-history.entity';
import { AdminProfile } from '../../sports-administrators/entities/admin-profile.entity';
import { FormResponse } from '../../registration-forms/entities/form-response.entity';
import { Achievement } from '../../achievements/entities/achievement.entity';
import { Competition } from '../../competitions/entities/competition.entity';
import { Document } from '../../documents/entities/document.entity';

// FILE: src/athletes/entities/athlete-profile.entity.ts
// CHANGE:
//   - publicVerificationId is now generated automatically via @BeforeInsert(),
//     so it can never be left unset or filled with a guessable value. (Fix 2)
//   - emergencyContactName / emergencyContactPhone REMOVED. Per the SRS,
//     emergency contact is an example of a coach-configured, sport-specific
//     field collected via RegistrationForm -> FormField -> FormResponse, not
//     a fixed universal attribute. Keeping both was two conflicting sources
//     of truth for the same fact. (Fix 5)
//   - faculty is kept in sync with department.faculty by a database trigger
//     whenever department is set — see
//     migrations/AddFacultyDepartmentSyncTrigger.ts. The direct column is
//     kept (not derived-only) because department is nullable and faculty
//     must remain filterable/indexable on its own. (Fix 6)
//   - firstName / lastName plain B-tree indexes REMOVED, superseded by
//     pg_trgm GIN indexes created in
//     migrations/AddTrigramSearchIndexes.ts, which actually support the
//     substring name search the SRS requires (a leading-wildcard ILIKE
//     query cannot use a plain B-tree index at all). (Fix 7)
// ============================================================================

@Entity('athlete_profiles')
@Check(`"year_of_entry" >= 1900 AND "year_of_entry" <= EXTRACT(YEAR FROM CURRENT_DATE) + 1`)
@Index(['matricNumber'], { unique: true, where: '"deleted_at" IS NULL' })
@Index(['publicVerificationId'], { unique: true, where: '"deleted_at" IS NULL' })
@Index(['verificationStatus'])
@Index(['yearOfEntry'])
@Index(['faculty', 'department', 'verificationStatus', 'deletedAt'])
export class AthleteProfile extends BaseEntity {
    @OneToOne(() => User, (user) => user.athleteProfile, { onDelete: 'CASCADE' })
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

    @Column({ type: 'jsonb', nullable: true, name: 'social_handles' })
    socialHandles: Record<string, string> | null;

    @Column({ type: 'enum', enum: Gender, nullable: true })
    gender: Gender | null;

    @Column({ type: 'date', nullable: true, name: 'date_of_birth' })
    dateOfBirth: Date | null;

    @Column({ type: 'text', nullable: true })
    biography: string | null;

    @Column({ type: 'varchar', length: 100, name: 'matric_number' })
    matricNumber: string;

    // Generated automatically in generatePublicVerificationId() below.
    // Not nullable at the DB level — every row is guaranteed to have one.
    @Column({ type: 'varchar', length: 50, name: 'public_verification_id' })
    publicVerificationId: string;

    @ManyToOne(() => Faculty, (faculty) => faculty.athleteProfiles, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'faculty_id' })
    faculty: Faculty | null;

    @ManyToOne(() => Department, (dept) => dept.athleteProfiles, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'department_id' })
    department: Department | null;

    // Academic level is deliberately not stored: it is derived from
    // yearOfEntry whenever it is needed, per the project's SRS.
    @Column({ type: 'int', name: 'year_of_entry' })
    yearOfEntry: number;

    @Column({ type: 'enum', enum: VerificationStatus, default: VerificationStatus.PENDING, name: 'verification_status' })
    verificationStatus: VerificationStatus;

    @ManyToOne(() => AdminProfile, (admin) => admin.verifiedAthletes, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'verified_by' })
    verifiedBy: AdminProfile | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'verified_at' })
    verifiedAt: Date | null;

    @Column({ type: 'text', nullable: true, name: 'verification_notes' })
    verificationNotes: string | null;

    @VersionColumn()
    version: number;

    @OneToMany(() => AthleteSport, (junction) => junction.athleteProfile)
    athleteSports: AthleteSport[];

    @OneToMany(() => FormResponse, (response) => response.athleteProfile)
    formResponses: FormResponse[];

    @OneToMany(() => Achievement, (ach) => ach.athleteProfile)
    achievements: Achievement[];

    @OneToMany(() => Competition, (comp) => comp.athleteProfile)
    competitions: Competition[];

    @OneToMany(() => Document, (doc) => doc.athleteProfile)
    documents: Document[];

    @OneToOne(() => AthleteStatistics, (stats) => stats.athleteProfile)
    statistics: AthleteStatistics;

    @OneToMany(() => CaptainHistory, (history) => history.athleteProfile)
    captainHistories: CaptainHistory[];

    // Fix 2: guarantees every inserted row gets a URL-safe, unguessable public
    // identifier without relying on application code to remember to set one.
    // The guard allows an explicit value to be passed (e.g. by a data
    // migration) without being overwritten.
    @BeforeInsert()
    generatePublicVerificationId() {
        if (!this.publicVerificationId) {
            this.publicVerificationId = generateVerificationId();
        }
    }
}

// ============================================================================
// 8. ATHLETE SPORT (Junction)
