import { PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';
import { customAlphabet } from 'nanoid';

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

export const generateVerificationId = customAlphabet(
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

export enum AthleteSportStatus {
    ACTIVE = 'active',
    LEFT = 'left',
    SUSPENDED = 'suspended',
    GRADUATED = 'graduated',
}

// ============================================================================
// 1. USER ENTITY
