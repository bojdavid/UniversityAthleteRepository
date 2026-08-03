import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { FormField } from './form-field.entity';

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
