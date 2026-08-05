import { Controller, Post, Body, Patch, Param, UseGuards, Delete, Request } from '@nestjs/common';
import { RegistrationFormsService } from '../services/registration-forms.service';
import { MockAuthGuard } from '../../common/guards/mock-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, RegistrationFormStatus } from '../../common/entities/base.entity';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { CreateRegistrationFormDto } from '../dto/create-registration-form.dto';
import { UpdateRegistrationFormDto } from '../dto/update-registration-form.dto';

@ApiTags('registration-forms')
@ApiBearerAuth()
@Controller('registration-forms')
export class RegistrationFormsController {
    constructor(private readonly registrationFormsService: RegistrationFormsService) {}

    @Post()
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Create a new registration form' })
    async createForm(@Body() dto: CreateRegistrationFormDto, @Request() req: any) {
        return this.registrationFormsService.createForm(dto, req.user.sub);
    }

    @Patch(':id')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Update a registration form' })
    async updateForm(@Param('id') id: string, @Body() dto: UpdateRegistrationFormDto, @Request() req: any) {
        return this.registrationFormsService.updateForm(id, dto, req.user.sub);
    }

    @Patch(':id/status')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Update registration form status (Publish, Close, Archive)' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', enum: Object.values(RegistrationFormStatus) },
            },
            required: ['status'],
        },
    })
    async updateFormStatus(
        @Param('id') id: string,
        @Body('status') status: RegistrationFormStatus,
        @Request() req: any
    ) {
        return this.registrationFormsService.updateFormStatus(id, status, req.user.sub);
    }

    @Delete(':id')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.COACH, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Soft delete a registration form' })
    async softDeleteForm(@Param('id') id: string) {
        return this.registrationFormsService.softDeleteForm(id);
    }
}
