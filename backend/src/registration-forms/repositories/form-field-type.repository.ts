import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { FormFieldType } from '../entities/form-field-type.entity';

@Injectable()
export class FormFieldTypeRepository extends BaseRepository<FormFieldType> {
    constructor(
        @InjectRepository(FormFieldType)
        repository: Repository<FormFieldType>,
    ) {
        super(repository);
    }

    /**
     * Find form field type by name
     */
    async findByName(name: string, relations?: string[]): Promise<FormFieldType | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Find active form field types
     */
    async findActive(relations?: string[]): Promise<FormFieldType[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Find inactive form field types
     */
    async findInactive(relations?: string[]): Promise<FormFieldType[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Search form field types by name
     */
    async search(searchTerm: string, limit: number = 20): Promise<FormFieldType[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('type')
            .where('LOWER(type.name) LIKE :pattern', { pattern })
            .orWhere('LOWER(type.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('type.name', 'ASC')
            .getMany();
    }

    /**
     * Check if form field type name exists
     */
    async existsByName(name: string): Promise<boolean> {
        return this.exists({ name } as any);
    }

    /**
     * Count active form field types
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count form fields for a type
     */
    async countFormFields(formFieldTypeId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('type')
            .leftJoin('type.formFields', 'formField')
            .where('type.id = :formFieldTypeId', { formFieldTypeId })
            .getCount();
    }
}
