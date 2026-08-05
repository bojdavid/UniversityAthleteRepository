import { Controller, Post, Body, Patch, Param, UseGuards, Delete, Request, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { AthletesService } from '../services/athletes.service';
import { CreateAthleteRequestDto } from '../dto/create-athlete-request.dto';
import { UpdateAthleteProfileDto } from '../dto/update-athlete-profile.dto';
import { CreateDocumentDto } from '../../documents/dto/create-document.dto';
import { VerificationService } from '../services/verification.service';
import { MockAuthGuard } from '../../common/guards/mock-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, VerificationStatus } from '../../common/entities/base.entity';

@ApiTags('Athletes')
@Controller('athletes')
@UseGuards(MockAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AthletesController {
    constructor(
        private readonly athletesService: AthletesService,
        private readonly verificationService: VerificationService
    ) {}

    @Post('register')
    // Registration might be public, or requires no specific role.
    @ApiOperation({ summary: 'Register a new athlete' })
    @ApiResponse({ status: 201, description: 'Athlete registered successfully' })
    @ApiResponse({ status: 409, description: 'Email or matric number already exists' })
    async registerAthlete(@Body() createAthleteDto: CreateAthleteRequestDto) {
        const data = await this.athletesService.registerAthlete(createAthleteDto);
        return {
            success: true,
            message: 'Athlete registered successfully',
            data,
        };
    }

    @Patch(':id/profile')
    @Roles(UserRole.ATHLETE, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update athlete profile' })
    @ApiResponse({ status: 200, description: 'Profile updated successfully' })
    @ApiResponse({ status: 404, description: 'Athlete profile not found' })
    async updateProfile(
        @Param('id') id: string,
        @Body() updateDto: UpdateAthleteProfileDto,
    ) {
        const data = await this.athletesService.updateAthleteProfile(id, updateDto);
        return {
            success: true,
            message: 'Athlete profile updated successfully',
            data,
        };
    }

    @Patch(':id/academic-info')
    @Roles(UserRole.ATHLETE, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Change Department/Faculty' })
    @ApiResponse({ status: 200, description: 'Academic info updated successfully' })
    async changeDepartmentFaculty(
        @Param('id') id: string,
        @Body('facultyId') facultyId: string,
        @Body('departmentId') departmentId: string,
    ) {
        const data = await this.athletesService.changeDepartmentFaculty(id, facultyId, departmentId);
        return {
            success: true,
            message: 'Academic info updated successfully',
            data,
        };
    }

    @Post(':id/documents')
    @Roles(UserRole.ATHLETE, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Upload an athlete document (Passport, ID, Medical)' })
    @ApiResponse({ status: 201, description: 'Document uploaded successfully' })
    async uploadDocument(
        @Param('id') id: string,
        @Body() documentDto: CreateDocumentDto,
    ) {
        const data = await this.athletesService.uploadDocument(id, documentDto);
        return {
            success: true,
            message: 'Document uploaded successfully',
            data,
        };
    }

    @Patch(':id/suspend')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Suspend an athlete' })
    @ApiResponse({ status: 200, description: 'Athlete suspended successfully' })
    async suspendAthlete(@Param('id') id: string) {
        const data = await this.athletesService.suspendAthlete(id);
        return {
            success: true,
            message: 'Athlete suspended successfully',
            data,
        };
    }

    @Patch(':id/activate')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Activate an athlete' })
    @ApiResponse({ status: 200, description: 'Athlete activated successfully' })
    async activateAthlete(@Param('id') id: string) {
        const data = await this.athletesService.activateAthlete(id);
        return {
            success: true,
            message: 'Athlete activated successfully',
            data,
        };
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Soft delete an athlete' })
    @ApiResponse({ status: 200, description: 'Athlete deleted successfully' })
    async softDeleteAthlete(@Param('id') id: string) {
        const data = await this.athletesService.softDeleteAthlete(id);
        return {
            success: true,
            message: 'Athlete deleted successfully',
            data,
        };
    }

    @Patch(':id/review')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Review athlete verification (Approve/Reject)' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', enum: Object.values(VerificationStatus) },
                notes: { type: 'string', nullable: true },
            },
            required: ['status'],
        },
    })
    async reviewAthlete(
        @Param('id') id: string,
        @Body('status') status: VerificationStatus,
        @Body('notes') notes: string | null,
        @Req() req: any
    ) {
        return this.verificationService.verifyAthlete(id, status, notes, req.user.sub);
    }
}
