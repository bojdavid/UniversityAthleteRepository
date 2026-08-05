import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { CoachesService } from '../services/coaches.service';
import { CreateCoachRequestDto } from '../dto/create-coach-request.dto';
import { UpdateCoachProfileDto } from '../dto/update-coach-profile.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Coaches')
@Controller('coaches')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class CoachesController {
    constructor(private readonly coachesService: CoachesService) {}

    @Post()
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Register a new coach (Admin only)' })
    @ApiCreatedResponse({ description: 'Coach registered successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async register(@Body() dto: CreateCoachRequestDto) {
        return this.coachesService.registerCoach(dto);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Get all coaches (Admin only)' })
    @ApiOkResponse({ description: 'Returns a list of coaches' })
    async findAll(@Query() query: PaginationDto) {
        return this.coachesService.findAll(query);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Get a coach by ID (Admin, Coach)' })
    @ApiOkResponse({ description: 'Returns a coach profile' })
    @ApiNotFoundResponse({ description: 'Coach not found' })
    async findOne(@Param('id') id: string) {
        return this.coachesService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Update a coach profile (Admin, Self)' })
    @ApiOkResponse({ description: 'Coach updated successfully' })
    @ApiNotFoundResponse({ description: 'Coach not found' })
    async update(@Param('id') id: string, @Body() dto: UpdateCoachProfileDto) {
        return this.coachesService.updateCoachProfile(id, dto);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete a coach (Admin only)' })
    @ApiOkResponse({ description: 'Coach deleted successfully' })
    @ApiNotFoundResponse({ description: 'Coach not found' })
    async remove(@Param('id') id: string) {
        return this.coachesService.softDeleteCoach(id);
    }

    @Post(':coachId/captain/:athleteId/sport/:sportId')
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Assign a captain to a sport (Coach only)' })
    @ApiCreatedResponse({ description: 'Captain assigned successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async assignCaptain(
        @Param('coachId') coachId: string, // Could also use CurrentUser instead of URL param if desired
        @Param('athleteId') athleteId: string,
        @Param('sportId') sportId: string,
        @CurrentUser() user: any
    ) {
        // Here we use the CurrentUser to ensure the Coach is assigning as themselves
        return this.coachesService.assignCaptain(user.id, athleteId, sportId);
    }

    @Delete(':coachId/captain/:athleteId/sport/:sportId')
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Revoke a captain from a sport (Coach only)' })
    @ApiOkResponse({ description: 'Captain revoked successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async revokeCaptain(
        @Param('coachId') coachId: string,
        @Param('athleteId') athleteId: string,
        @Param('sportId') sportId: string,
        @CurrentUser() user: any
    ) {
        return this.coachesService.revokeCaptain(user.id, athleteId, sportId);
    }
}
