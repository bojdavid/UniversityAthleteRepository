import { Controller, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { DocumentsService } from '../services/documents.service';
import { MedicalService } from '../services/medical.service';
import { VerificationService } from '../../athletes/services/verification.service';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole, ReviewStatus } from '../../common/entities/base.entity';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody, ApiOkResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';

@ApiTags('Documents')
@ApiBearerAuth()
@Controller('documents')
export class DocumentsController {
    constructor(
        private readonly documentsService: DocumentsService,
        private readonly verificationService: VerificationService,
        private readonly medicalService: MedicalService
    ) {}

    @Patch(':id/review')
    @UseGuards(RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Review a document', description: '[Admin, Coach, Captain] Verify, approve, or reject an uploaded document.' })
    @ApiOkResponse({ description: 'Document review submitted successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN, COACH, or Captain role' })
    @ApiNotFoundResponse({ description: 'Document not found' })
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
        @CurrentUser() user: any
    ) {
        return this.verificationService.verifyUploadedDocument(id, status, comments, user.id);
    }

    @Patch(':id/expire-medical')
    @UseGuards(RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Expire a medical clearance document', description: '[Admin Only] Manually expire a medical clearance.' })
    @ApiOkResponse({ description: 'Medical clearance expired successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Medical clearance document not found' })
    async expireMedicalClearance(
        @Param('id') id: string,
        @CurrentUser() user: any
    ) {
        return this.medicalService.expireMedicalClearance(id, user.id);
    }
}

