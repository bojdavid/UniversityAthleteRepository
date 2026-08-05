import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentsController } from './controllers/documents.controller';
import { DocumentsService } from './services/documents.service';
import { MedicalService } from './services/medical.service';
import { AthletesModule } from '../athletes/athletes.module';
import { DocumentRepository } from './repositories/document.repository';
import { DocumentTypeRepository } from './repositories/document-type.repository';
import { AdminProfileRepository } from '../sports-administrators/repositories/admin-profile.repository';
import { Document } from './entities/document.entity';
import { DocumentType } from './entities/document-type.entity';
import { AdminProfile } from '../sports-administrators/entities/admin-profile.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Document, DocumentType, AdminProfile]),
        AthletesModule
    ],
    controllers: [DocumentsController],
    providers: [DocumentsService, MedicalService, DocumentRepository, DocumentTypeRepository, AdminProfileRepository],
    exports: [DocumentsService, MedicalService, DocumentRepository, DocumentTypeRepository],
})
export class DocumentsModule {}
