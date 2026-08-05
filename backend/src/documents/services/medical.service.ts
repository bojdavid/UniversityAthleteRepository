import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { DocumentRepository } from '../repositories/document.repository';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { ReviewStatus } from '../../common/entities/base.entity';
import { VerificationService } from '../../athletes/services/verification.service';
import { CreateDocumentDto } from '../dto/create-document.dto';

@Injectable()
export class MedicalService {
    constructor(
        private readonly documentRepository: DocumentRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly verificationService: VerificationService,
        private readonly dataSource: DataSource,
    ) {}

    async uploadMedicalReport(athleteProfileId: string, documentDto: CreateDocumentDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const docRepo = this.documentRepository.getRepository(manager);
            const athleteRepo = this.athleteProfileRepository.getRepository(manager);

            const profile = await athleteRepo.findOne({ where: { id: athleteProfileId }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Athlete profile not found');

            const document = docRepo.create({
                ...documentDto,
                athleteProfile: profile,
                uploadedBy: profile.user,
                // Ensure document type is explicitly tied to MEDICAL here in practice
            });

            return docRepo.save(document);
        });
    }

    async approveMedicalClearance(documentId: string, reviewerUserId: string, notes?: string) {
        return this.verificationService.verifyUploadedDocument(documentId, ReviewStatus.APPROVED, notes || 'Medical clearance approved', reviewerUserId);
    }

    async rejectMedicalClearance(documentId: string, reviewerUserId: string, notes: string) {
        return this.verificationService.verifyUploadedDocument(documentId, ReviewStatus.REJECTED, notes, reviewerUserId);
    }

    async expireMedicalClearance(documentId: string, reviewerUserId: string) {
        return this.verificationService.verifyUploadedDocument(documentId, ReviewStatus.REJECTED, 'Medical clearance expired.', reviewerUserId);
    }
}
