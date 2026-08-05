import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Document } from '../entities/document.entity';
import { ReviewStatus } from '../../common/entities/base.entity';

@Injectable()
export class DocumentRepository extends BaseRepository<Document> {
    constructor(
        @InjectRepository(Document)
        repository: Repository<Document>,
    ) {
        super(repository);
    }

    /**
     * Find documents by athlete profile
     */
    async findByAthleteProfile(athleteProfileId: string, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { athleteProfile: { id: athleteProfileId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find documents by document type
     */
    async findByDocumentType(documentTypeId: string, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { documentType: { id: documentTypeId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find documents by review status
     */
    async findByReviewStatus(status: ReviewStatus, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { reviewStatus: status },
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find approved documents
     */
    async findApproved(relations?: string[]): Promise<Document[]> {
        return this.findByReviewStatus(ReviewStatus.APPROVED, relations);
    }

    /**
     * Find pending documents
     */
    async findPendingReview(relations?: string[]): Promise<Document[]> {
        return this.findByReviewStatus(ReviewStatus.PENDING, relations);
    }

    /**
     * Find rejected documents
     */
    async findRejected(relations?: string[]): Promise<Document[]> {
        return this.findByReviewStatus(ReviewStatus.REJECTED, relations);
    }

    /**
     * Find document by checksum
     */
    async findByChecksum(checksum: string, relations?: string[]): Promise<Document | null> {
        return this.findOne({ checksum } as any, relations);
    }

    /**
     * Find documents by uploader
     */
    async findByUploader(uploaderId: string, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { uploadedBy: { id: uploaderId } } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find documents verified by admin
     */
    async findByVerifier(verifierId: string, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { verifiedBy: { id: verifierId } } as any,
            relations: relations as any,
            order: { verifiedAt: 'DESC' } as any,
        });
    }

    /**
     * Find documents by storage provider
     */
    async findByStorageProvider(storageProvider: string, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { storageProvider } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find documents by mime type
     */
    async findByMimeType(mimeType: string, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { mimeType } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Find documents by file extension
     */
    async findByFileExtension(fileExtension: string, relations?: string[]): Promise<Document[]> {
        return this.findAll({
            where: { fileExtension } as any,
            relations: relations as any,
            order: { createdAt: 'DESC' } as any,
        });
    }

    /**
     * Search documents by filename
     */
    async search(searchTerm: string, limit: number = 20): Promise<Document[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('document')
            .where('LOWER(document.originalFileName) LIKE :pattern', { pattern })
            .orWhere('LOWER(document.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('document.createdAt', 'DESC')
            .getMany();
    }

    /**
     * Find documents by athlete and type
     */
    async findByAthleteAndType(athleteProfileId: string, documentTypeId: string, relations?: string[]): Promise<Document[]> {
        return this.repository.find({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                documentType: { id: documentTypeId } as any,
            },
            relations: relations as any,
            order: { createdAt: 'DESC' },
        });
    }

    /**
     * Count documents by athlete
     */
    async countByAthleteProfile(athleteProfileId: string): Promise<number> {
        return this.count({ athleteProfile: { id: athleteProfileId } } as any);
    }

    /**
     * Count approved documents by athlete
     */
    async countApprovedByAthleteProfile(athleteProfileId: string): Promise<number> {
        return this.repository.count({
            where: {
                athleteProfile: { id: athleteProfileId } as any,
                reviewStatus: ReviewStatus.APPROVED,
            },
        });
    }

    /**
     * Count documents by review status
     */
    async countByReviewStatus(status: ReviewStatus): Promise<number> {
        return this.count({ reviewStatus: status });
    }

    /**
     * Find documents by size range
     */
    async findByFileSizeRange(minSize: number, maxSize: number, relations?: string[]): Promise<Document[]> {
        const qb = this.repository
            .createQueryBuilder('document')
            .where('document.fileSize >= :minSize', { minSize })
            .andWhere('document.fileSize <= :maxSize', { maxSize })
            .orderBy('document.fileSize', 'DESC');

        if (relations && relations.length > 0) {
            relations.forEach((relation) => {
                qb.leftJoinAndSelect(`document.${relation}`, relation);
            });
        }

        return qb.getMany();
    }

    /**
     * Check if checksum exists
     */
    async existsByChecksum(checksum: string): Promise<boolean> {
        return this.exists({ checksum } as any);
    }

    /**
     * Find recent documents
     */
    async findRecent(limit: number = 10, relations?: string[]): Promise<Document[]> {
        return this.repository.find({
            relations: relations as any,
            order: { createdAt: 'DESC' },
            take: limit,
        });
    }
}
