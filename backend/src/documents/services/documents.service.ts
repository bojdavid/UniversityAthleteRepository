import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { DocumentRepository } from '../repositories/document.repository';
import { ReviewStatus } from '../../common/entities/base.entity';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';

@Injectable()
export class DocumentsService {
    constructor(
        private readonly documentRepository: DocumentRepository,
        private readonly adminProfileRepository: AdminProfileRepository,
        private readonly dataSource: DataSource,
    ) {}

    async reviewDocument(documentId: string, status: ReviewStatus, comments: string | null, reviewerUserId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const docRepo = this.documentRepository.getRepository(manager);
            const adminRepo = this.adminProfileRepository.getRepository(manager);

            const document = await docRepo.findOne({ where: { id: documentId }, relations: { verifiedBy: true } });
            if (!document) {
                throw new NotFoundException('Document not found');
            }

            const admin = await adminRepo.findOne({ where: { user: { id: reviewerUserId } } });
            if (!admin) {
                throw new NotFoundException('Reviewer admin profile not found');
            }

            document.reviewStatus = status;
            document.reviewComments = comments || null;
            document.verifiedBy = admin;
            document.verifiedAt = new Date();

            return docRepo.save(document);
        });
    }

    async expireMedicalClearance(documentId: string, reviewerUserId: string) {
        // Technically expiration might just mean marking it rejected or a specific status.
        // We'll mark it rejected with a specific comment.
        return this.reviewDocument(documentId, ReviewStatus.REJECTED, 'Medical clearance expired.', reviewerUserId);
    }
}
