import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocumentsController } from './controllers/documents.controller';
import { DocumentsService } from './services/documents.service';
import { DocumentRepository } from './repositories/document.repository';
import { DocumentTypeRepository } from './repositories/document-type.repository';
import { AdminProfileRepository } from '../sports-administrators/repositories/admin-profile.repository';
import { Document } from './entities/document.entity';
import { DocumentType } from './entities/document-type.entity';
import { AdminProfile } from '../sports-administrators/entities/admin-profile.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Document, DocumentType, AdminProfile])],
    controllers: [DocumentsController],
    providers: [DocumentsService, DocumentRepository, DocumentTypeRepository, AdminProfileRepository],
    exports: [DocumentsService, DocumentRepository, DocumentTypeRepository],
})
export class DocumentsModule {}
