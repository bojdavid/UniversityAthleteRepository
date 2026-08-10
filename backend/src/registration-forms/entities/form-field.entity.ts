import { Entity, Column, ManyToOne, OneToMany, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { RegistrationForm } from './registration-form.entity';
export enum FormFieldTypeEnum {
    TEXT = 'TEXT',
    NUMBER = 'NUMBER',
    DATE = 'DATE',
    SELECT = 'SELECT',
    CHECKBOX = 'CHECKBOX',
    RADIO = 'RADIO'
}
import { FormResponse } from './form-response.entity';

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

    @Column({ type: 'enum', enum: FormFieldTypeEnum, default: FormFieldTypeEnum.TEXT, name: 'field_type' })
    fieldType: FormFieldTypeEnum;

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
