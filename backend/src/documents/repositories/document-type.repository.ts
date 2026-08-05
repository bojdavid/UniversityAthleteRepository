import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { DocumentType } from '../entities/document-type.entity';

@Injectable()
export class DocumentTypeRepository extends BaseRepository<DocumentType> {
    constructor(
        @InjectRepository(DocumentType)
        repository: Repository<DocumentType>,
    ) {
        super(repository);
    }

    /**
     * Find document type by name
     */
    async findByName(name: string, relations?: string[]): Promise<DocumentType | null> {
        return this.findOne({ name } as any, relations);
    }

    /**
     * Find active document types
     */
    async findActive(relations?: string[]): Promise<DocumentType[]> {
        return this.findAll({
            where: { isActive: true },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Find inactive document types
     */
    async findInactive(relations?: string[]): Promise<DocumentType[]> {
        return this.findAll({
            where: { isActive: false },
            relations: relations as any,
            order: { name: 'ASC' } as any,
        });
    }

    /**
     * Search document types by name
     */
    async search(searchTerm: string, limit: number = 20): Promise<DocumentType[]> {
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
     * Check if document type name exists
     */
    async existsByName(name: string): Promise<boolean> {
        return this.exists({ name } as any);
    }

    /**
     * Count active document types
     */
    async countActive(): Promise<number> {
        return this.count({ isActive: true });
    }

    /**
     * Count documents for a type
     */
    async countDocuments(documentTypeId: string): Promise<number> {
        return this.repository
            .createQueryBuilder('type')
            .leftJoin('type.documents', 'document')
            .where('type.id = :documentTypeId', { documentTypeId })
            .getCount();
    }
}
