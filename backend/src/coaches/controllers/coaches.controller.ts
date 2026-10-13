import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse, ApiQuery } from '@nestjs/swagger';
import { CoachesService } from '../services/coaches.service';
import { CreateCoachRequestDto } from '../dto/create-coach-request.dto';
import { UpdateCoachProfileDto } from '../dto/update-coach-profile.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';
import { Public } from '../../common/decorators/public.decorator';
import { CreateCoachSportDto } from '../dto/create-coach-sport.dto';

@ApiTags('Coaches')
@Controller('coaches')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class CoachesController {
    constructor(private readonly coachesService: CoachesService) {}

    @Post()
    @Public()
    @ApiOperation({ summary: 'Register a new coach', description: '[Public] Self-register as a coach. No authentication required.' })
    @ApiCreatedResponse({ description: 'Coach registered successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    async register(@Body() dto: CreateCoachRequestDto) {
        return this.coachesService.registerCoach(dto);
    }

    @Get()
    @Public()
    @ApiOperation({ summary: 'Get all coaches', description: '[Public] Retrieve a paginated list of coaches. Sensitive data (phone, email, DOB) is not included.' })
    @ApiOkResponse({ description: 'Returns a list of coaches' })
    @ApiQuery({ name: 'status', required: false, description: 'Comma-separated verification statuses (pending, approved, rejected)' })
    async findAll(@Query() query: PaginationDto, @Query('status') status?: string) {
        return this.coachesService.findAllPublic(query, { status });
    }

    @Get(':id')
    @Public()
    @ApiOperation({ summary: 'Get a coach by ID', description: '[Public] Fetch a specific coach profile. Sensitive data is not included.' })
    @ApiOkResponse({ description: 'Returns a coach profile' })
    @ApiNotFoundResponse({ description: 'Coach not found' })
    async findOne(@Param('id') id: string, @CurrentUser() requestUser: any) {
        return this.coachesService.findByIdPublic(id, requestUser);
    }

    @Patch(':id/approve')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Approve a coach', description: '[Admin Only] Approve a coach profile.' })
    @ApiOkResponse({ description: 'Coach approved successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Coach not found' })
    async approveCoach(@Param('id') id: string) {
        return this.coachesService.approveCoach(id);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Update a coach profile', description: '[Admin, Self] Update coach details.' })
    @ApiOkResponse({ description: 'Coach updated successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires correct role or ownership' })
    @ApiNotFoundResponse({ description: 'Coach not found' })
    async update(@Param('id') id: string, @Body() dto: UpdateCoachProfileDto, @CurrentUser() user: any) {
        return this.coachesService.updateCoachProfile(id, dto, user);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete a coach', description: '[Admin Only] Soft delete a coach profile.' })
    @ApiOkResponse({ description: 'Coach deleted successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Coach not found' })
    async remove(@Param('id') id: string) {
        return this.coachesService.softDeleteCoach(id);
    }

    @Post(':coachId/captain/:athleteId/sport/:sportId')
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Assign a captain to a sport', description: '[Coach Only] Assign an athlete as the captain for a specific sport.' })
    @ApiCreatedResponse({ description: 'Captain assigned successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Coach must be assigned to this sport' })
    @ApiNotFoundResponse({ description: 'Coach or Athlete not found' })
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
    @ApiOperation({ summary: 'Revoke a captain from a sport', description: '[Coach Only] Revoke captaincy status from an athlete for a specific sport.' })
    @ApiOkResponse({ description: 'Captain revoked successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Coach must be assigned to this sport' })
    @ApiNotFoundResponse({ description: 'Captaincy record not found' })
    async revokeCaptain(
        @Param('coachId') coachId: string,
        @Param('athleteId') athleteId: string,
        @Param('sportId') sportId: string,
        @CurrentUser() user: any
    ) {
        return this.coachesService.revokeCaptain(user.id, athleteId, sportId);
    }

    @Get(':coachId/captains/sport/:sportId')
    @Roles(UserRole.COACH, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Get current captains for a sport', description: '[Coach, Admin] Retrieve all current captains for the given sport.' })
    @ApiOkResponse({ description: 'Returns current CaptainHistory records with athlete details' })
    @ApiNotFoundResponse({ description: 'Coach or sport not found' })
    @ApiForbiddenResponse({ description: 'Forbidden - Coach must be assigned to this sport' })
    async getCurrentCaptains(
        @Param('coachId') coachId: string,
        @Param('sportId') sportId: string,
        @CurrentUser() user: any,
    ) {
        return this.coachesService.getCurrentCaptains(user.id, sportId);
    }

    @Post('sport')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Assign coach to a sport', description: '[Admin Only] Assign a coach to manage a sport. Automatically deactivates the previous active coach for this sport.' })
    @ApiCreatedResponse({ description: 'Coach assigned to sport successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    async assignCoachToSport(@Body() dto: CreateCoachSportDto) {
        return this.coachesService.assignCoachToSport(dto);
    }

    @Delete(':coachId/sport/:sportId')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Remove coach from a sport', description: '[Admin Only] Make a coach inactive for a given sport.' })
    @ApiOkResponse({ description: 'Coach removed successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Assignment not found' })
    async removeCoachFromSport(@Param('coachId') coachId: string, @Param('sportId') sportId: string) {
        return this.coachesService.removeCoachFromSport(coachId, sportId);
    }

    @Get('sport/:sportId/history')
    @Public()
    @ApiOperation({ summary: 'Get coach history for a sport', description: '[Public] Retrieve current and former coaches for a given sport.' })
    @ApiOkResponse({ description: 'Returns a list of coach histories' })
    async getSportCoachesHistory(@Param('sportId') sportId: string) {
        return this.coachesService.getSportCoachesHistory(sportId);
    }
}
