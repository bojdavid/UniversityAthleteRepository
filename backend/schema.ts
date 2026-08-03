// =============================================================================
// TYPEORM ENTITY MODEL — REVISION 2 (CORRECTED)
// Digital Repository for Student Athlete Profiles
//
// This revision applies 9 fixes identified in schema review, applied one at a
// time with reasoning discussed and approved before each change. A summary of
// every fix is in the CHANGELOG block at the end of this file.
// =============================================================================

import {
    Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
    DeleteDateColumn, ManyToOne, OneToMany, OneToOne, JoinColumn, Index, Unique,
    Check, VersionColumn, BeforeInsert
} from 'typeorm';
import { customAlphabet } from 'nanoid';

// ============================================================================
// BASE ENTITIES
// FILE: src/common/entities/base.entity.ts
//
// Three base classes, not one. Using a single mutable, soft-deletable
// BaseEntity for every table — including audit logs and auth tokens — meant
// an audit trail could be silently updated or hidden via soft delete, which
// defeats its purpose as a forensic record. (Fix 4)
// ============================================================================

// Standard base for mutable, soft-deletable business entities.
export abstract class BaseEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
    updatedAt: Date;

    @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true })
    deletedAt: Date | null;
}

// For records that must never be updated or hidden after creation
// (e.g. audit logs, short-lived single-use tokens).
export abstract class ImmutableEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;
}

// For records that legitimately mutate after creation but must never be
// soft-deleted, because their full history (including revoked/expired state)
// is itself a forensic record (e.g. login sessions).
export abstract class TrackedEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
    updatedAt: Date;
}

// ============================================================================
// ID GENERATION
// Used by AthleteProfile.publicVerificationId (Fix 2).
// URL-safe alphabet: lowercase letters + digits, excluding ambiguous
// characters (0/O, 1/l/I) since this identifier is user- and URL-facing.
// 12 characters over a 32-character alphabet gives ~60 bits of entropy —
// not practically guessable, short enough for a URL or future QR code.
// ============================================================================

const generateVerificationId = customAlphabet(
    '23456789abcdefghjkmnpqrstuvwxyz',
    12,
);

// ============================================================================
// ENUMS — Only for values that rarely change
// ============================================================================

export enum UserRole {
    ATHLETE = 'athlete',
    COACH = 'coach',
    // Renamed from 'admin' to match the role name used consistently throughout
    // the project's requirements and dissertation: "Sports Administrator".
    // (Fix, Optional #3)
    SPORTS_ADMIN = 'sports_admin',
}

export enum Gender {
    MALE = 'male',
    FEMALE = 'female',
    OTHER = 'other',
    PREFER_NOT_TO_SAY = 'prefer_not_to_say',
}

export enum VerificationStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}

export enum AccountStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    SUSPENDED = 'suspended',
    PENDING_VERIFICATION = 'pending_verification',
}

export enum ReviewStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
    RETURNED_FOR_CORRECTION = 'returned_for_correction',
}

export enum RegistrationFormStatus {
    DRAFT = 'draft',
    PUBLISHED = 'published',
    CLOSED = 'closed',
    ARCHIVED = 'archived',
}

// ============================================================================
// 1. USER ENTITY
// FILE: src/users/entities/user.entity.ts
// ============================================================================

@Entity('users')
@Index(['email'], { unique: true, where: '"deleted_at" IS NULL' })
@Index(['role'])
@Index(['accountStatus'])
@Index(['createdAt'])
export class User extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    email: string;

    @Column({ type: 'varchar', length: 255, name: 'password_hash' })
    passwordHash: string;

    @Column({ type: 'enum', enum: UserRole })
    role: UserRole;

    @Column({ type: 'enum', enum: AccountStatus, default: AccountStatus.PENDING_VERIFICATION, name: 'account_status' })
    accountStatus: AccountStatus;

    @Column({ type: 'boolean', default: false, name: 'email_verified' })
    emailVerified: boolean;

    @OneToOne(() => AthleteProfile, (profile) => profile.user)
    athleteProfile: AthleteProfile;

    @OneToOne(() => CoachProfile, (profile) => profile.user)
    coachProfile: CoachProfile;

    @OneToOne(() => AdminProfile, (profile) => profile.user)
    adminProfile: AdminProfile;

    @OneToMany(() => UserSession, (session) => session.user)
    sessions: UserSession[];

    @OneToMany(() => EmailVerification, (ev) => ev.user)
    emailVerifications: EmailVerification[];

    @OneToMany(() => PasswordReset, (pr) => pr.user)
    passwordResets: PasswordReset[];

    @OneToMany(() => Document, (doc) => doc.uploadedBy)
    uploadedDocuments: Document[];

    @OneToMany(() => AuditLog, (log) => log.performedBy)
    auditLogs: AuditLog[];

    @OneToMany(() => RegistrationForm, (form) => form.createdBy)
    createdForms: RegistrationForm[];

    @OneToMany(() => RegistrationForm, (form) => form.updatedBy)
    updatedForms: RegistrationForm[];
}

// ============================================================================
// 2. FACULTY ENTITY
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
// FILE: src/sports/entities/sport.entity.ts
// CHANGE:
//   - A Sport can never be hard-deleted while anything still references it
//     (athletes, coaches, captaincy history, or competitions). Deactivate via
//     isActive instead. See onDelete policy on the relations that point here
//     (AthleteSport, CoachSport, CaptainHistory, Competition — all RESTRICT).
//     (Fix 8)
// ============================================================================

@Entity('sports')
@Index(['name'], { unique: true })
export class Sport extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'text', nullable: true })
    rules: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => AthleteSport, (junction) => junction.sport)
    athleteSports: AthleteSport[];

    @OneToMany(() => CoachSport, (junction) => junction.sport)
    coachSports: CoachSport[];

    @OneToMany(() => RegistrationForm, (form) => form.sport)
    registrationForms: RegistrationForm[];

    @OneToMany(() => CaptainHistory, (history) => history.sport)
    captainHistories: CaptainHistory[];

    @OneToMany(() => Competition, (comp) => comp.sport)
    competitions: Competition[];
}

// ============================================================================
// 5. COMPETITION LEVEL (Lookup)
// FILE: src/sports/entities/competition-level.entity.ts
// CHANGE: No structural changes.
// ============================================================================

@Entity('competition_levels')
@Index(['name'], { unique: true })
export class CompetitionLevel extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => Competition, (comp) => comp.competitionLevel)
    competitions: Competition[];
}

// ============================================================================
// 6. COMPETITION CATEGORY (Lookup)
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

    @Column({ type: 'varchar', length: 500, nullable: true, name: 'profile_photo' })
    profilePhoto: string | null;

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
// FILE: src/athletes/entities/athlete-sport.entity.ts
// CHANGE:
//   - sport relation changed CASCADE -> RESTRICT. A Sport should never be
//     hard-deletable while athletes are still members of it; deactivate via
//     Sport.isActive instead. (Fix 8)
//   - metadata / GIN index REMOVED. Nothing in the project's requirements
//     reads or writes arbitrary per-membership data; jerseyNumber, isPrimary,
//     joinedAt, and leftAt already cover everything the SRS asks for. An
//     unused jsonb + GIN index is index-maintenance cost with no benefit.
//     (Fix, Optional #2)
// ============================================================================

@Entity('athlete_sports')
@Unique(['athleteProfile', 'sport'])
@Index(['athleteProfile'])
@Index(['sport'])
export class AthleteSport extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.athleteSports, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Sport, (sport) => sport.athleteSports, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @Column({ type: 'boolean', default: false, name: 'is_primary' })
    isPrimary: boolean;

    @Column({ type: 'timestamptz', name: 'joined_at' })
    joinedAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'left_at' })
    leftAt: Date | null;

    @Column({ type: 'varchar', length: 50, nullable: true, name: 'jersey_number' })
    jerseyNumber: string | null;
}

// ============================================================================
// 9. ATHLETE STATISTICS ENTITY
// FILE: src/athletes/entities/athlete-statistics.entity.ts
// CHANGE: No structural changes. See updated doc comment below regarding
// atomic increments (Fix, Optional #4) — no @VersionColumn added here;
// optimistic locking is the wrong tool for a concurrently-incremented
// counter. Use repository.increment() instead of read-modify-write.
// ============================================================================

/**
 * READ-ONLY AGGREGATE ENTITY
 *
 * This entity stores denormalized statistics for fast dashboard reads.
 * DO NOT manually modify these fields in application code.
 *
 * Updates should be performed by:
 *   - Database triggers on competitions/achievements tables
 *   - Scheduled background jobs (e.g., nightly recalculation)
 *   - Domain event handlers listening to CompetitionApproved / AchievementApproved events
 *
 * IMPORTANT: When updating counters from event handlers, use atomic
 * increment operations (repository.increment()) rather than read-modify-write
 * (find, mutate in JS, save()), to avoid lost updates when concurrent events
 * affect the same athlete's row.
 *
 * Manual edits risk data inconsistency with the source tables.
 */
@Entity('athlete_statistics')
@Index(['athleteProfile'], { unique: true })
@Index(['totalPoints'])
@Index(['competitionsCount'])
export class AthleteStatistics extends BaseEntity {
    @OneToOne(() => AthleteProfile, (profile) => profile.statistics, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @Column({ type: 'int', default: 0, name: 'competitions_count' })
    competitionsCount: number;

    @Column({ type: 'int', default: 0, name: 'achievements_count' })
    achievementsCount: number;

    @Column({ type: 'int', default: 0, name: 'gold_medals' })
    goldMedals: number;

    @Column({ type: 'int', default: 0, name: 'silver_medals' })
    silverMedals: number;

    @Column({ type: 'int', default: 0, name: 'bronze_medals' })
    bronzeMedals: number;

    @Column({ type: 'int', default: 0, name: 'championships_won' })
    championshipsWon: number;

    @Column({ type: 'int', default: 0, name: 'total_points' })
    totalPoints: number;

    @Column({ type: 'int', default: 0, name: 'captaincy_count' })
    captaincyCount: number;

    @Column({ type: 'date', nullable: true, name: 'first_competition_date' })
    firstCompetitionDate: Date | null;

    @Column({ type: 'date', nullable: true, name: 'last_competition_date' })
    lastCompetitionDate: Date | null;
}

// ============================================================================
// 10. CAPTAIN HISTORY ENTITY
// FILE: src/athletes/entities/captain-history.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT. Per the SRS, a
//     replaced captain must retain "Previous Team Captain" on their profile;
//     the record must never be destroyed as a side effect of deleting an
//     unrelated row. (Fix 1)
//   - sport relation changed CASCADE -> RESTRICT, for the same reason: a
//     Sport being hard-deleted must not silently destroy captaincy history.
//     (Fix 8)
//   - ADDED a partial unique index on sport where isCurrent = true, so the
//     database itself enforces "one current captain per sport" instead of
//     relying entirely on application code. Replaces the old plain
//     (sport, isCurrent) index, which offered the same query performance
//     without the uniqueness guarantee. (Fix 3)
//   - ADDED @VersionColumn() for optimistic locking, consistent with other
//     reviewable/editable entities in the schema. (Fix, Optional #4)
// ============================================================================

@Entity('captain_histories')
@Unique(['athleteProfile', 'sport', 'startDate'])
@Index(['athleteProfile'])
@Index(['sport'])
@Index(['isCurrent'])
@Index(['endDate'])
@Index(['sport'], { unique: true, where: '"is_current" = true' })
export class CaptainHistory extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.captainHistories, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Sport, (sport) => sport.captainHistories, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @ManyToOne(() => CoachProfile, (profile) => profile.captainHistories, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'assigned_by' })
    assignedBy: CoachProfile | null;

    @Column({ type: 'timestamptz', name: 'start_date' })
    startDate: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'end_date' })
    endDate: Date | null;

    @Column({ type: 'boolean', default: true, name: 'is_current' })
    isCurrent: boolean;

    @Column({ type: 'text', nullable: true })
    notes: string | null;

    @VersionColumn()
    version: number;
}

// ============================================================================
// 11. COACH PROFILE ENTITY
// FILE: src/coaches/entities/coach-profile.entity.ts
// CHANGE: No structural changes in this revision.
// ============================================================================

@Entity('coach_profiles')
@Index(['user'], { unique: true })
@Index(['staffId'], { unique: true, where: '"deleted_at" IS NULL' })
export class CoachProfile extends BaseEntity {
    @OneToOne(() => User, (user) => user.coachProfile, { onDelete: 'CASCADE' })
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

    @Column({ type: 'enum', enum: Gender, nullable: true })
    gender: Gender | null;

    @Column({ type: 'date', nullable: true, name: 'date_of_birth' })
    dateOfBirth: Date | null;

    @Column({ type: 'text', nullable: true })
    biography: string | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    office: string | null;

    @Column({ type: 'varchar', length: 100, name: 'staff_id' })
    staffId: string;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @VersionColumn()
    version: number;

    @OneToMany(() => CoachSport, (junction) => junction.coachProfile)
    coachSports: CoachSport[];

    @OneToMany(() => RegistrationForm, (form) => form.coachProfile)
    registrationForms: RegistrationForm[];

    @OneToMany(() => CaptainHistory, (history) => history.assignedBy)
    captainHistories: CaptainHistory[];
}

// ============================================================================
// 12. COACH SPORT (Junction)
// FILE: src/coaches/entities/coach-sport.entity.ts
// CHANGE:
//   - sport relation changed CASCADE -> RESTRICT, consistent with the same
//     "never hard-delete a Sport while referenced" rule applied throughout.
//     (Fix 8)
// ============================================================================

@Entity('coach_sports')
@Unique(['coachProfile', 'sport'])
@Index(['coachProfile'])
@Index(['sport'])
export class CoachSport extends BaseEntity {
    @ManyToOne(() => CoachProfile, (profile) => profile.coachSports, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'coach_profile_id' })
    coachProfile: CoachProfile;

    @ManyToOne(() => Sport, (sport) => sport.coachSports, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @Column({ type: 'timestamptz', name: 'assigned_at' })
    assignedAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'removed_at' })
    removedAt: Date | null;

    @Column({ type: 'boolean', default: false, name: 'is_primary' })
    isPrimary: boolean;

    @ManyToOne(() => AdminProfile, (admin) => admin.assignedCoachSports, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'assigned_by' })
    assignedBy: AdminProfile | null;
}

// ============================================================================
// 13. ADMIN PROFILE ENTITY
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
// FILE: src/registration-forms/entities/registration-form.entity.ts
// CHANGE:
//   - coachProfile relation changed CASCADE -> RESTRICT. Deleting a coach's
//     account must never silently destroy their forms (and, transitively,
//     every athlete's submitted responses). Use RegistrationFormStatus.
//     ARCHIVED instead of deleting a form that has real submissions. (Fix 1)
// ============================================================================

@Entity('registration_forms')
@Index(['coachProfile'])
@Index(['sport'])
@Index(['status'])
@Index(['submissionDeadline'])
export class RegistrationForm extends BaseEntity {
    @ManyToOne(() => CoachProfile, (profile) => profile.registrationForms, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'coach_profile_id' })
    coachProfile: CoachProfile;

    @ManyToOne(() => Sport, (sport) => sport.registrationForms, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport | null;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @Column({ type: 'boolean', default: true, name: 'is_required' })
    isRequired: boolean;

    @Column({ type: 'enum', enum: RegistrationFormStatus, default: RegistrationFormStatus.DRAFT, name: 'status' })
    status: RegistrationFormStatus;

    @Column({ type: 'timestamptz', nullable: true, name: 'submission_deadline' })
    submissionDeadline: Date | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'published_at' })
    publishedAt: Date | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'closed_at' })
    closedAt: Date | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'created_by' })
    createdBy: User | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'updated_by' })
    updatedBy: User | null;

    @VersionColumn()
    version: number;

    // CASCADE is intentional and safe here: a FormField has no independent
    // meaning without its parent form (composition, not reference), so fields
    // should be deletable along with a form or during form editing.
    // Data-loss protection for anything an athlete has actually submitted
    // lives one level down, on FormResponse.formField (RESTRICT below) — that
    // constraint is what actually blocks deleting a form/field that has real
    // submitted responses, causing the whole delete to fail rather than
    // silently cascading through to destroyed FormResponse rows. (Fix 9)
    @OneToMany(() => FormField, (field) => field.form, { cascade: true })
    fields: FormField[];
}

// ============================================================================
// 15. FORM FIELD TYPE (Lookup)
// FILE: src/registration-forms/entities/form-field-type.entity.ts
// CHANGE: No structural changes.
// ============================================================================

@Entity('form_field_types')
@Index(['name'], { unique: true })
export class FormFieldType extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => FormField, (field) => field.fieldType)
    formFields: FormField[];
}

// ============================================================================
// 16. FORM FIELD ENTITY
// FILE: src/registration-forms/entities/form-field.entity.ts
// CHANGE: No structural changes. See comment on form relation below. (Fix 9)
// ============================================================================

@Entity('form_fields')
@Index(['form'])
@Index(['displayOrder'])
export class FormField extends BaseEntity {
    // See the matching comment on RegistrationForm.fields above: CASCADE here
    // is intentional (composition relationship), and is safe because
    // FormResponse.formField below is RESTRICT, which is where real data-loss
    // protection actually applies.
    @ManyToOne(() => RegistrationForm, (form) => form.fields, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'form_id' })
    form: RegistrationForm;

    @Column({ type: 'varchar', length: 255, name: 'field_name' })
    fieldName: string;

    @Column({ type: 'varchar', length: 255, name: 'field_label' })
    fieldLabel: string;

    @ManyToOne(() => FormFieldType, (type) => type.formFields, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'field_type_id' })
    fieldType: FormFieldType;

    @Column({ type: 'boolean', default: true, name: 'is_required' })
    isRequired: boolean;

    @Column({ type: 'int', default: 0, name: 'display_order' })
    displayOrder: number;

    @Column({ type: 'jsonb', nullable: true })
    options: Record<string, any> | null;

    @Column({ type: 'jsonb', nullable: true, name: 'validation_rules' })
    validationRules: Record<string, any> | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    placeholder: string | null;

    @Column({ type: 'text', nullable: true, name: 'help_text' })
    helpText: string | null;

    @OneToMany(() => FormResponse, (response) => response.formField)
    responses: FormResponse[];
}

// ============================================================================
// 17. FORM RESPONSE ENTITY
// FILE: src/registration-forms/entities/form-response.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT.
//   - formField relation changed CASCADE -> RESTRICT.
//   Together these mean an athlete's submitted answers can never be
//   destroyed as a side effect of deleting the athlete's profile, a coach's
//   account, a form, or a field — the delete is rejected instead. (Fix 1)
// ============================================================================

@Entity('form_responses')
@Unique(['athleteProfile', 'formField'])
@Index(['athleteProfile'])
@Index(['formField'])
export class FormResponse extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.formResponses, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => FormField, (field) => field.responses, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'form_field_id' })
    formField: FormField;

    @Column({ type: 'text', nullable: true })
    value: string | null;

    @Column({ type: 'varchar', length: 500, nullable: true, name: 'file_path' })
    filePath: string | null;
}

// ============================================================================
// 18. ACHIEVEMENT TYPE (Lookup)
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
// FILE: src/competitions/entities/competition.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT. An athlete's
//     competition history must never be destroyed as a side effect of
//     deleting the athlete's account. (Fix 1)
//   - metadata / GIN index REMOVED, for the same reason as Achievement above:
//     nothing in scope reads or writes arbitrary extra data here. (Fix,
//     Optional #2)
// ============================================================================

@Entity('competitions')
@Index(['athleteProfile'])
@Index(['sport'])
@Index(['competitionLevel'])
@Index(['competitionCategory'])
@Index(['reviewStatus'])
@Index(['reviewedBy'])
@Index(['eventDate'])
export class Competition extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.competitions, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => Sport, (sport) => sport.competitions, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'sport_id' })
    sport: Sport;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'date', nullable: true, name: 'event_date' })
    eventDate: Date | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    location: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'result_position' })
    resultPosition: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'result_time_score' })
    resultTimeScore: string | null;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @ManyToOne(() => CompetitionLevel, (level) => level.competitions, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_level_id' })
    competitionLevel: CompetitionLevel | null;

    @ManyToOne(() => CompetitionCategory, (cat) => cat.competitions, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'competition_category_id' })
    competitionCategory: CompetitionCategory | null;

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

    @OneToMany(() => Achievement, (ach) => ach.competition)
    achievements: Achievement[];
}

// ============================================================================
// 21. DOCUMENT TYPE (Lookup)
// FILE: src/documents/entities/document-type.entity.ts
// CHANGE: No structural changes.
// ============================================================================

@Entity('document_types')
@Index(['name'], { unique: true })
export class DocumentType extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: true, name: 'is_active' })
    isActive: boolean;

    @OneToMany(() => Document, (doc) => doc.documentType)
    documents: Document[];
}

// ============================================================================
// 22. DOCUMENT ENTITY
// FILE: src/documents/entities/document.entity.ts
// CHANGE:
//   - athleteProfile relation changed CASCADE -> RESTRICT. Uploaded
//     certificates/photographs must never be destroyed as a side effect of
//     deleting the athlete's account. (Fix 1)
//   - metadata GIN index REMOVED, but the metadata column itself is KEPT.
//     Unlike Achievement/Competition, file-storage metadata (image
//     dimensions, provider-returned fields, scan status, etc.) is a common,
//     legitimate use of a flexible column even without a named requirement
//     today. The GIN index is dropped because nothing currently queries
//     into it; add one back if/when a real filter or search need appears.
//     (Fix, Optional #2)
// ============================================================================

@Entity('documents')
@Index(['athleteProfile'])
@Index(['documentType'])
@Index(['uploadedBy'])
@Index(['checksum'])
@Index(['reviewStatus'])
@Index(['verifiedBy'])
export class Document extends BaseEntity {
    @ManyToOne(() => AthleteProfile, (profile) => profile.documents, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'athlete_profile_id' })
    athleteProfile: AthleteProfile;

    @ManyToOne(() => DocumentType, (type) => type.documents, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'document_type_id' })
    documentType: DocumentType;

    @Column({ type: 'varchar', length: 255, name: 'original_file_name' })
    originalFileName: string;

    @Column({ type: 'varchar', length: 255, name: 'stored_file_name' })
    storedFileName: string;

    @Column({ type: 'varchar', length: 100, name: 'storage_provider' })
    storageProvider: string;

    @Column({ type: 'varchar', length: 255, name: 'bucket_name' })
    bucketName: string;

    @Column({ type: 'varchar', length: 500, name: 'object_key' })
    objectKey: string;

    @Column({ type: 'varchar', length: 500, name: 'public_url' })
    publicUrl: string;

    @Column({ type: 'varchar', length: 64, nullable: true })
    checksum: string | null;

    @Column({ type: 'varchar', length: 100, name: 'mime_type' })
    mimeType: string;

    @Column({ type: 'varchar', length: 20, name: 'file_extension' })
    fileExtension: string;

    @Column({ type: 'bigint', name: 'file_size' })
    fileSize: number;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'jsonb', nullable: true })
    metadata: Record<string, any> | null;

    @Column({ type: 'enum', enum: ReviewStatus, default: ReviewStatus.PENDING, name: 'review_status' })
    reviewStatus: ReviewStatus;

    @Column({ type: 'text', nullable: true, name: 'review_comments' })
    reviewComments: string | null;

    @ManyToOne(() => AdminProfile, (admin) => admin.verifiedDocuments, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'verified_by' })
    verifiedBy: AdminProfile | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'verified_at' })
    verifiedAt: Date | null;

    @ManyToOne(() => User, (user) => user.uploadedDocuments, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'uploaded_by' })
    uploadedBy: User | null;

    @VersionColumn()
    version: number;
}

// ============================================================================
// 23. USER SESSION ENTITY
// FILE: src/auth/entities/user-session.entity.ts
// CHANGE: Now extends TrackedEntity instead of BaseEntity. A session
// legitimately mutates (lastActivity, revokedAt) but should never be
// soft-deletable — the full history of an account's sessions, including
// revoked ones, is itself useful forensic data after a security incident.
// (Fix 4)
// ============================================================================

@Entity('user_sessions')
@Index(['user'])
@Index(['refreshTokenHash'], { unique: true })
@Index(['expiresAt'])
@Index(['lastActivity'])
@Index(['isCurrent'])
export class UserSession extends TrackedEntity {
    @ManyToOne(() => User, (user) => user.sessions, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 255, name: 'refresh_token_hash' })
    refreshTokenHash: string;

    @Column({ type: 'varchar', length: 255, nullable: true, name: 'device_name' })
    deviceName: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true })
    browser: string | null;

    @Column({ type: 'varchar', length: 100, nullable: true, name: 'operating_system' })
    operatingSystem: string | null;

    @Column({ type: 'text', nullable: true, name: 'user_agent' })
    userAgent: string | null;

    @Column({ type: 'inet', nullable: true, name: 'ip_address' })
    ipAddress: string | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    location: string | null;

    @Column({ type: 'timestamptz', nullable: true, name: 'last_activity' })
    lastActivity: Date | null;

    @Column({ type: 'timestamptz', name: 'expires_at' })
    expiresAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'revoked_at' })
    revokedAt: Date | null;

    @Column({ type: 'boolean', default: true, name: 'is_current' })
    isCurrent: boolean;
}

// ============================================================================
// 24. EMAIL VERIFICATION ENTITY
// FILE: src/auth/entities/email-verification.entity.ts
// CHANGE: Now extends ImmutableEntity instead of BaseEntity. This is a
// short-lived, single-purpose token; verifiedAt already records its one
// meaningful state change, so no separate updatedAt tracking is needed, and
// it should never be soft-deletable. (Fix 4)
// ============================================================================

@Entity('email_verifications')
@Index(['user'])
@Index(['token'], { unique: true })
@Index(['expiresAt'])
export class EmailVerification extends ImmutableEntity {
    @ManyToOne(() => User, (user) => user.emailVerifications, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 255 })
    token: string;

    @Column({ type: 'timestamptz', name: 'expires_at' })
    expiresAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'verified_at' })
    verifiedAt: Date | null;
}

// ============================================================================
// 25. PASSWORD RESET ENTITY
// FILE: src/auth/entities/password-reset.entity.ts
// CHANGE: Now extends ImmutableEntity instead of BaseEntity, for the same
// reason as EmailVerification — usedAt already records its one meaningful
// state change. (Fix 4)
// ============================================================================

@Entity('password_resets')
@Index(['user'])
@Index(['hashedToken'], { unique: true })
@Index(['expiresAt'])
export class PasswordReset extends ImmutableEntity {
    @ManyToOne(() => User, (user) => user.passwordResets, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({ type: 'varchar', length: 255, name: 'hashed_token' })
    hashedToken: string;

    @Column({ type: 'timestamptz', name: 'expires_at' })
    expiresAt: Date;

    @Column({ type: 'timestamptz', nullable: true, name: 'used_at' })
    usedAt: Date | null;
}

// ============================================================================
// 26. AUDIT LOG ENTITY
// FILE: src/audit/entities/audit-log.entity.ts
// CHANGE: Now extends ImmutableEntity instead of BaseEntity. An audit trail
// must be append-only: it should never be updatable, and never
// soft-deletable (which would let a compromised account or malicious
// insider hide their own actions from the very system meant to record
// them). Cleanup, if ever needed, should be a deliberate, logged,
// DBA-level operation outside the ORM, not an app-level delete. (Fix 4 —
// this was the most severe of the four Critical issues.)
// ============================================================================

@Entity('audit_logs')
@Index(['entityName', 'entityId'])
@Index(['performedBy'])
@Index(['createdAt'])
@Index(['oldValues'])
@Index(['newValues'])
export class AuditLog extends ImmutableEntity {
    @ManyToOne(() => User, (user) => user.auditLogs, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'performed_by' })
    performedBy: User | null;

    @Column({ type: 'varchar', length: 50 })
    action: string;

    @Column({ type: 'varchar', length: 100, name: 'entity_name' })
    entityName: string;

    @Column({ type: 'uuid', name: 'entity_id' })
    entityId: string;

    @Column({ type: 'jsonb', nullable: true, name: 'old_values' })
    oldValues: Record<string, any> | null;

    @Column({ type: 'jsonb', nullable: true, name: 'new_values' })
    newValues: Record<string, any> | null;

    @Column({ type: 'inet', nullable: true, name: 'ip_address' })
    ipAddress: string | null;

    @Column({ type: 'text', nullable: true, name: 'user_agent' })
    userAgent: string | null;

    @Column({ type: 'varchar', length: 10, nullable: true, name: 'request_method' })
    requestMethod: string | null;

    @Column({ type: 'varchar', length: 500, nullable: true, name: 'request_url' })
    requestUrl: string | null;
}

// ============================================================================
// 27. SETTINGS ENTITY
// FILE: src/settings/entities/settings.entity.ts
// CHANGE: No structural changes.
// ============================================================================

@Entity('settings')
@Index(['key'], { unique: true })
export class Settings extends BaseEntity {
    @Column({ type: 'varchar', length: 255, unique: true })
    key: string;

    @Column({ type: 'text' })
    value: string;

    @Column({ type: 'text', nullable: true })
    description: string | null;

    @Column({ type: 'boolean', default: false, name: 'is_encrypted' })
    isEncrypted: boolean;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'created_by' })
    createdBy: User | null;

    @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'updated_by' })
    updatedBy: User | null;

    @VersionColumn()
    version: number;
}

// =============================================================================
// CHANGELOG — REVISION 2
// =============================================================================
/*
================================================================================
FIXES APPLIED IN THIS REVISION
================================================================================

CRITICAL
--------
1. CASCADING HARD-DELETES
   Changed onDelete from CASCADE to RESTRICT on:
     - Achievement.athleteProfile
     - Competition.athleteProfile
     - Document.athleteProfile
     - FormResponse.athleteProfile
     - FormResponse.formField
     - CaptainHistory.athleteProfile
     - RegistrationForm.coachProfile
   User -> AthleteProfile / CoachProfile / AdminProfile remain CASCADE (a
   profile has no meaning without its user). Everything hanging off a
   profile can no longer be silently destroyed by deleting the profile,
   a coach account, or a form. Use soft delete (deletedAt) for normal
   deactivation; hard deletes are now rejected while dependent records
   exist.

2. MISSING publicVerificationId GENERATION
   Added @BeforeInsert() generatePublicVerificationId() to AthleteProfile,
   using a 12-character URL-safe nanoid. Removes both the risk of NOT NULL
   insert failures and the risk of a predictable/guessable value being used
   in its place.

3. NO "ONE CURRENT CAPTAIN PER SPORT" CONSTRAINT
   Replaced the plain (sport, isCurrent) index on CaptainHistory with a
   partial unique index: unique on sport where isCurrent = true. The
   database now rejects an attempt to create a second current captain for
   the same sport instead of silently allowing it.

4. MUTABLE / SOFT-DELETABLE AUDIT LOG
   Added ImmutableEntity (id, createdAt only) and TrackedEntity (id,
   createdAt, updatedAt, no deletedAt) base classes.
     - AuditLog       -> ImmutableEntity (append-only, never updatable or
                         hideable via soft delete)
     - EmailVerification, PasswordReset -> ImmutableEntity (single-purpose
                         tokens; verifiedAt/usedAt already record their one
                         state change)
     - UserSession    -> TrackedEntity (legitimately mutates, but full
                         session history including revoked sessions must
                         remain queryable, not soft-deletable)

RECOMMENDED
-----------
5. EMERGENCY CONTACT DUPLICATION
   Removed emergencyContactName / emergencyContactPhone from AthleteProfile.
   Per the SRS, emergency contact is a coach-configured, sport-specific
   field collected via RegistrationForm -> FormField -> FormResponse; the
   fixed columns were a second, conflicting source of truth for the same
   fact.

6. FACULTY / DEPARTMENT CONSISTENCY
   No entity-level change (Postgres CHECK constraints cannot reference
   another table). Added a database trigger — see
   migrations/AddFacultyDepartmentSyncTrigger.ts — that overwrites
   AthleteProfile.faculty_id from department.faculty_id whenever
   department_id is set or changed. The direct faculty column is kept
   (not derived-only) since department is nullable and faculty must
   remain independently filterable/indexable.

7. NO SUBSTRING SEARCH INDEX
   Removed the plain B-tree @Index(['firstName']) / @Index(['lastName'])
   from AthleteProfile. See migrations/AddTrigramSearchIndexes.ts, which
   enables the pg_trgm extension and creates GIN trigram indexes on both
   columns, so an ILIKE '%substring%' name search (the SRS's actual
   requirement) can use an index instead of a full table scan.

8. INCONSISTENT Sport CASCADE POLICY
   Changed onDelete from CASCADE to RESTRICT on:
     - AthleteSport.sport
     - CoachSport.sport
     - CaptainHistory.sport (see also Fix 1)
   Competition.sport was already RESTRICT. A Sport can now never be
   hard-deleted while any athlete membership, coach assignment, captaincy
   record, or competition still references it — deactivate via
   Sport.isActive instead.

9. FORM CLEANUP CASCADE RISK
   No further onDelete change required — already resolved by Fix 1
   (FormResponse.formField is now RESTRICT, which blocks any cascade from
   RegistrationForm or FormField reaching a FormResponse that holds real
   submitted data). Added clarifying comments on RegistrationForm.fields
   and FormField.form so the remaining CASCADE there (fields have no
   independent meaning without their form) isn't mistaken for a lingering
   bug and "fixed" in a way that would break legitimate draft-form editing.

OPTIONAL
--------
10. FormResponse.value TYPING — NO CHANGE.
    Every field type named in the SRS (text/short-answer values) fits the
    existing text column. Not changed; would be speculative scope beyond
    current requirements.

11. SPECULATIVE JSONB / GIN COLUMNS
    Removed metadata (and its GIN index) from AthleteSport, Achievement,
    and Competition — each already has explicit typed columns covering
    everything the SRS asks for. Document.metadata is KEPT (file-storage
    metadata is a legitimate, common need even without a named
    requirement) but its GIN index is dropped, since nothing currently
    queries into it.

12. UserRole 'admin' NAMING
    Renamed UserRole.ADMIN ('admin') to UserRole.SPORTS_ADMIN
    ('sports_admin'), matching the role name used consistently throughout
    the project's SRS and dissertation. See
    migrations/RenameAdminRoleValue.ts for the corresponding Postgres enum
    rename (only needed if data already exists).

13. INCONSISTENT @VersionColumn USAGE
    Added @VersionColumn() to CaptainHistory, for consistency with other
    reviewable/editable entities. Deliberately NOT added to
    AthleteStatistics — optimistic locking is the wrong tool for a
    concurrently-incremented counter; the doc comment on that entity now
    directs implementers to use repository.increment() (atomic SQL-level
    increment) instead of read-modify-write, which avoids the lost-update
    race without requiring a retry loop.

14. NO LOGIN-ATTEMPT / LOCKOUT TRACKING — NO CHANGE.
    Not required by the project's SRS. Brute-force protection is more
    commonly and more simply handled at the rate-limiting/middleware layer
    (e.g. NestJS's @nestjs/throttler) than via schema columns, and adding
    it here would mean designing and defending an authentication security
    policy that is outside this project's documented scope. Noted as a
    candidate for the dissertation's "Future Enhancements" discussion
    instead.

================================================================================
ENTITY INVENTORY (REVISION 2)
================================================================================

Total Concrete Entities:        27
Total Lookup Entities:           5  (CompetitionLevel, CompetitionCategory,
                                      AchievementType, DocumentType, FormFieldType)
Total Junction Tables:           2  (AthleteSport, CoachSport)
Total Enums:                     6  (UserRole, Gender, VerificationStatus,
                                      AccountStatus, ReviewStatus,
                                      RegistrationFormStatus)
Base Classes:                    3  (BaseEntity, ImmutableEntity, TrackedEntity)

This revision has NOT been re-scored against the original file's own
scorecard. Ratings for this schema were given independently in the review
that preceded these fixes; re-scoring after implementation and testing
(rather than after a design pass alone) is the more meaningful checkpoint.
================================================================================
*/