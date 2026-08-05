import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { DocumentRepository } from '../repositories/document.repository';
import { ReviewStatus } from '../../common/entities/base.entity';
import { AdminProfileRepository } from '../../sports-administrators/repositories/admin-profile.repository';

@Injectable()
export class DocumentsService {
    constructor(
        private readonly documentRepository: DocumentRepository,
        private readonly dataSource: DataSource,
    ) {}

    // Methods moved to VerificationService and MedicalService
}
