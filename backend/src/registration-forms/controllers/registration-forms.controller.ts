import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { RegistrationFormsService } from '../services/registration-forms.service';
import { CreateRegistrationFormDto } from '../dto/create-registration-form.dto';
import { UpdateRegistrationFormDto } from '../dto/update-registration-form.dto';
import { SubmitFormDto } from '../dto/submit-form.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Registration Forms')
@Controller('forms')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class RegistrationFormsController {
    constructor(private readonly formsService: RegistrationFormsService) {}

    @Post()
    @Roles(UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Create a new registration form', description: '[Coach, Captain] Create a new dynamic registration form for athletes.' })
    @ApiCreatedResponse({ description: 'Form created successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires COACH or Captain role' })
    async create(@Body() dto: CreateRegistrationFormDto, @CurrentUser() user: any) {
        return this.formsService.createForm(dto, user.id);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get all forms', description: '[Admin, Coach, Athlete] Retrieve a paginated list of all registration forms.' })
    @ApiOkResponse({ description: 'Returns a list of forms' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    async findAll(@Query() query: PaginationDto) {
        return this.formsService.findAll(query);
    }

    @Get('athlete/assigned')
    @Roles(UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get assigned forms', description: '[Athlete] Retrieve all forms assigned to the current athlete.' })
    @ApiOkResponse({ description: 'Returns a list of assigned forms' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    async findAssigned(@CurrentUser() user: any) {
        return this.formsService.findForAthlete(user.id);
    }

    @Get('coach/my-forms')
    @Roles(UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Get coach forms', description: '[Coach] Retrieve all forms created by the coach with response counts.' })
    @ApiOkResponse({ description: 'Returns a list of coach forms' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    async findCoachForms(@CurrentUser() user: any) {
        return this.formsService.findForCoach(user.id);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get a form by ID', description: '[Admin, Coach, Athlete] Fetch a specific registration form.' })
    @ApiOkResponse({ description: 'Returns a form' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiNotFoundResponse({ description: 'Form not found' })
    async findOne(@Param('id') id: string) {
        return this.formsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Update a form', description: '[Coach, Captain] Update an existing registration form.' })
    @ApiOkResponse({ description: 'Form updated successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires COACH or Captain role and ownership' })
    @ApiNotFoundResponse({ description: 'Form not found' })
    async update(
        @Param('id') id: string, 
        @Body() dto: UpdateRegistrationFormDto, 
        @CurrentUser() user: any
    ) {
        return this.formsService.updateForm(id, dto, user.id);
    }

    @Delete(':id')
    @Roles(UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Delete a form', description: '[Coach, Captain] Soft delete a registration form.' })
    @ApiOkResponse({ description: 'Form deleted successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires COACH or Captain role and ownership' })
    @ApiNotFoundResponse({ description: 'Form not found' })
    async remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.formsService.softDeleteForm(id, user.id);
    }

    @Post(':id/submit')
    @Roles(UserRole.ATHLETE)
    @ApiOperation({ summary: 'Submit a registration form', description: '[Athlete Only] Submit answers to a registration form.' })
    @ApiCreatedResponse({ description: 'Form submitted successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires ATHLETE role' })
    @ApiNotFoundResponse({ description: 'Form not found' })
    async submit(
        @Param('id') id: string, 
        @Body() dto: SubmitFormDto, 
        @CurrentUser() user: any
    ) {
        return this.formsService.submitForm(id, user.id, dto);
    }

    @Get(':id/responses')
    @Roles(UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get athlete responses', description: '[Athlete] Retrieve own responses for a specific form.' })
    @ApiOkResponse({ description: 'Returns list of responses' })
    async getResponses(
        @Param('id') id: string,
        @CurrentUser() user: any
    ) {
        return this.formsService.getAthleteResponses(id, user.id);
    }

    @Get(':id/export')
    @Roles(UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Export form responses', description: '[Coach] Export all responses for a form.' })
    @ApiOkResponse({ description: 'Returns full form responses data' })
    async exportResponses(
        @Param('id') id: string,
        @CurrentUser() user: any
    ) {
        return this.formsService.exportFormResponses(id, user.id);
    }
}
