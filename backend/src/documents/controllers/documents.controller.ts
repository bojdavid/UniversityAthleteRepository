import { Controller, Patch, Param, Body, UseGuards, Request } from '@nestjs/common';
import { DocumentsService } from '../services/documents.service';
import { MedicalService } from '../services/medical.service';
import { VerificationService } from '../../athletes/services/verification.service';
import { MockAuthGuard } from '../../common/guards/mock-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, ReviewStatus } from '../../common/entities/base.entity';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiTags('documents')
@ApiBearerAuth()
@Controller('documents')
export class DocumentsController {
    constructor(
        private readonly documentsService: DocumentsService,
        private readonly verificationService: VerificationService,
        private readonly medicalService: MedicalService
    ) {}

    @Patch(':id/review')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Review a document (Verify/Approve/Reject)' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', enum: Object.values(ReviewStatus) },
                comments: { type: 'string', nullable: true },
            },
            required: ['status'],
        },
    })
    async reviewDocument(
        @Param('id') id: string,
        @Body('status') status: ReviewStatus,
        @Body('comments') comments: string | null,
        @Request() req: any
    ) {
        return this.verificationService.verifyUploadedDocument(id, status, comments, req.user.sub);
    }

    @Patch(':id/expire-medical')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Expire a medical clearance document' })
    async expireMedicalClearance(
        @Param('id') id: string,
        @Request() req: any
    ) {
        return this.medicalService.expireMedicalClearance(id, req.user.sub);
    }
}
