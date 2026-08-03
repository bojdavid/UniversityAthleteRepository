import { Entity, Column, ManyToOne, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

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