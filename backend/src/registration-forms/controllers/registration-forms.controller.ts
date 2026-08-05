import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { RegistrationFormsService } from '../services/registration-forms.service';
import { CreateRegistrationFormDto } from '../dto/create-registration-form.dto';
import { UpdateRegistrationFormDto } from '../dto/update-registration-form.dto';
import { SubmitFormDto } from '../dto/submit-form.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Registration Forms')
@Controller('forms')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class RegistrationFormsController {
    constructor(private readonly formsService: RegistrationFormsService) {}

    @Post()
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Create a new registration form (Coach only)' })
    @ApiCreatedResponse({ description: 'Form created successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async create(@Body() dto: CreateRegistrationFormDto, @CurrentUser() user: any) {
        return this.formsService.createForm(dto, user.id);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get all forms' })
    @ApiOkResponse({ description: 'Returns a list of forms' })
    async findAll(@Query() query: PaginationDto) {
        return this.formsService.findAll(query);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get a form by ID' })
    @ApiOkResponse({ description: 'Returns a form' })
    @ApiNotFoundResponse({ description: 'Form not found' })
    async findOne(@Param('id') id: string) {
        return this.formsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Update a form (Coach only)' })
    @ApiOkResponse({ description: 'Form updated successfully' })
    @ApiNotFoundResponse({ description: 'Form not found' })
    async update(
        @Param('id') id: string, 
        @Body() dto: UpdateRegistrationFormDto, 
        @CurrentUser() user: any
    ) {
        return this.formsService.updateForm(id, dto, user.id);
    }

    @Delete(':id')
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Delete a form (Coach only)' })
    @ApiOkResponse({ description: 'Form deleted successfully' })
    @ApiNotFoundResponse({ description: 'Form not found' })
    async remove(@Param('id') id: string) {
        return this.formsService.softDeleteForm(id);
    }

    @Post(':id/submit')
    @Roles(UserRole.ATHLETE)
    @ApiOperation({ summary: 'Submit a registration form (Athlete only)' })
    @ApiCreatedResponse({ description: 'Form submitted successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async submit(
        @Param('id') id: string, 
        @Body() dto: SubmitFormDto, 
        @CurrentUser() user: any
    ) {
        return this.formsService.submitForm(id, user.id, dto);
    }
}
