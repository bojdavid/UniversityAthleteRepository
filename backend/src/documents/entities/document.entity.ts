import { Entity, Column, ManyToOne, JoinColumn, Index, VersionColumn } from 'typeorm';
import { BaseEntity, ReviewStatus } from '../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { AdminProfile } from '../../sports-administrators/entities/admin-profile.entity';
import { Achievement } from '../../achievements/entities/achievement.entity';
import { Competition } from '../../competitions/entities/competition.entity';
import { DocumentType } from './document-type.entity';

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
