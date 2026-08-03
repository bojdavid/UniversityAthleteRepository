import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Document } from './document.entity';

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
