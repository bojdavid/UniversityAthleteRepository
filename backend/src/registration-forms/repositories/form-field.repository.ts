import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { FormField } from '../entities/form-field.entity';

@Injectable()
export class FormFieldRepository extends BaseRepository<FormField> {
    constructor(
        @InjectRepository(FormField)
        repository: Repository<FormField>,
    ) {
        super(repository);
    }

    /**
     * Find form fields by registration form
     */
    async findByForm(formId: string, relations?: string[]): Promise<FormField[]> {
        return this.findAll({
            where: { form: { id: formId } } as any,
            relations: relations as any,
            order: { displayOrder: 'ASC' } as any,
        });
    }

    /**
     * Find form fields by field type
     */
    async findByFieldType(fieldTypeId: string, relations?: string[]): Promise<FormField[]> {
        return this.findAll({
            where: { fieldType: { id: fieldTypeId } } as any,
            relations: relations as any,
            order: { displayOrder: 'ASC' } as any,
        });
    }

    /**
     * Find required fields for a form
     */
    async findRequiredByForm(formId: string, relations?: string[]): Promise<FormField[]> {
        return this.repository.find({
            where: {
                form: { id: formId } as any,
                isRequired: true,
            },
            relations: relations as any,
            order: { displayOrder: 'ASC' },
        });
    }

    /**
     * Find optional fields for a form
     */
    async findOptionalByForm(formId: string, relations?: string[]): Promise<FormField[]> {
        return this.repository.find({
            where: {
                form: { id: formId } as any,
                isRequired: false,
            },
            relations: relations as any,
            order: { displayOrder: 'ASC' },
        });
    }

    /**
     * Find field by form and field name
     */
    async findByFormAndName(formId: string, fieldName: string, relations?: string[]): Promise<FormField | null> {
        return this.repository.findOne({
            where: {
                form: { id: formId } as any,
                fieldName,
            },
            relations: relations as any,
        });
    }

    /**
     * Search fields by name or label
     */
    async search(searchTerm: string, limit: number = 20): Promise<FormField[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('field')
            .where('LOWER(field.fieldName) LIKE :pattern', { pattern })
            .orWhere('LOWER(field.fieldLabel) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('field.displayOrder', 'ASC')
            .getMany();
    }

    /**
     * Count fields by form
     */
    async countByForm(formId: string): Promise<number> {
        return this.count({ form: { id: formId } } as any);
    }

    /**
     * Count required fields by form
     */
    async countRequiredByForm(formId: string): Promise<number> {
        return this.repository.count({
            where: {
                form: { id: formId } as any,
                isRequired: true,
            },
        });
    }

    /**
     * Get max display order for a form
     */
    async getMaxDisplayOrder(formId: string): Promise<number> {
        const result = await this.repository
            .createQueryBuilder('field')
            .select('MAX(field.displayOrder)', 'maxOrder')
            .where('field.form.id = :formId', { formId })
            .getRawOne();
        
        return result?.maxOrder || 0;
    }

    /**
     * Check if field name exists in form
     */
    async existsByFormAndName(formId: string, fieldName: string): Promise<boolean> {
        const count = await this.repository.count({
            where: {
                form: { id: formId } as any,
                fieldName,
            },
        });
        
        return count > 0;
    }
}
