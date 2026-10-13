import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse, ApiBody, ApiQuery } from '@nestjs/swagger';
import { AthletesService } from '../services/athletes.service';
import { VerificationService } from '../services/verification.service';
import { CreateAthleteRequestDto } from '../dto/create-athlete-request.dto';
import { UpdateAthleteProfileDto } from '../dto/update-athlete-profile.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Athletes')
@Controller('athletes')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class AthletesController {
    constructor(
        private readonly athletesService: AthletesService,
        private readonly verificationService: VerificationService,
    ) {}

    @Post()
    @Public()
    @ApiOperation({ summary: 'Register a new athlete', description: '[Public] Self-register as an athlete. No authentication required.' })
    @ApiCreatedResponse({ description: 'Athlete registered successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    async register(@Body() dto: CreateAthleteRequestDto) {
        return this.athletesService.registerAthlete(dto);
    }

    @Post('legacy')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Register a legacy athlete', description: '[Admin Only] Register a legacy athlete - automatically verified and approved.' })
    @ApiCreatedResponse({ description: 'Legacy athlete registered successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    async registerLegacy(@Body() dto: CreateAthleteRequestDto, @CurrentUser() user: any) {
        return this.athletesService.registerLegacyAthlete(dto, user.id);
    }

    @Get()
    @Public()
    @ApiOperation({ summary: 'Get all athletes', description: '[Public] Retrieve a paginated list of athletes. Sensitive fields (email, phone) are omitted.' })
    @ApiOkResponse({ description: 'Returns a list of athletes' })
    @ApiQuery({ name: 'sport', required: false, description: 'Filter by sport name or sport ID' })
    @ApiQuery({ name: 'status', required: false, enum: ['pending', 'approved', 'rejected'] })
    async findAll(
        @Query() query: PaginationDto,
        @Query('sport') sport?: string,
        @Query('status') status?: string,
    ) {
        return this.athletesService.findAll(query, { sport, status });
    }

    @Get('sport/:sportId')
    @Public()
    @ApiOperation({ summary: 'Get athletes in a sport', description: '[Public] Retrieve active athletes for a specific sport.' })
    @ApiOkResponse({ description: 'Returns a list of athletes' })
    async getSportAthletes(@Param('sportId') sportId: string) {
        return this.athletesService.getSportAthletes(sportId);
    }

    @Get(':id/public')
    @Public()
    @ApiOperation({ summary: 'Get public athlete profile', description: '[Public] Retrieve a public view of an athlete profile.' })
    @ApiOkResponse({ description: 'Returns an athlete profile' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async findPublicById(@Param('id') id: string, @CurrentUser() requestUser: any) {
        return this.athletesService.findPublicById(id, requestUser);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE, 'captain')
    @ApiOperation({ summary: 'Get an athlete by ID', description: '[Admin, Coach, Captain, Self] Retrieve a specific athlete profile.' })
    @ApiOkResponse({ description: 'Returns an athlete profile' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires correct role or ownership' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async findOne(@Param('id') id: string, @CurrentUser() user: any) {
        return this.athletesService.findById(id, user);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Update an athlete profile', description: '[Admin, Self] Update athlete details.' })
    @ApiOkResponse({ description: 'Athlete updated successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires correct role or ownership' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async update(@Param('id') id: string, @Body() dto: UpdateAthleteProfileDto, @CurrentUser() user: any) {
        return this.athletesService.updateAthleteProfile(id, dto, user);
    }

    @Patch(':id/approve')
    @Roles(UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Approve an athlete registration', description: '[Coach, Captain] Approve a pending athlete registration.' })
    @ApiOkResponse({ description: 'Athlete approved successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires COACH or Captain role' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    @ApiBody({ schema: { type: 'object', properties: { notes: { type: 'string' } } } })
    async approveAthlete(@Param('id') id: string, @Body('notes') notes: string, @CurrentUser() user: any) {
        return this.verificationService.approveAthleteByCoach(id, user.id, notes);
    }

    @Patch(':id/reject')
    @Roles(UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Reject an athlete registration', description: '[Coach, Captain] Reject a pending athlete registration.' })
    @ApiOkResponse({ description: 'Athlete rejected successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires COACH or Captain role' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    @ApiBody({ schema: { type: 'object', properties: { notes: { type: 'string' } }, required: ['notes'] } })
    async rejectAthlete(@Param('id') id: string, @Body('notes') notes: string, @CurrentUser() user: any) {
        return this.verificationService.rejectAthleteByCoach(id, user.id, notes);
    }

    @Patch(':id/suspend')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Suspend an athlete', description: '[Admin Only] Suspend an athlete account.' })
    @ApiOkResponse({ description: 'Athlete suspended successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async suspendAthlete(@Param('id') id: string) {
        return this.athletesService.suspendAthlete(id);
    }

    @Patch(':id/activate')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Activate an athlete', description: '[Admin Only] Reactivate a suspended or inactive athlete account.' })
    @ApiOkResponse({ description: 'Athlete activated successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async activateAthlete(@Param('id') id: string) {
        return this.athletesService.activateAthlete(id);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete an athlete', description: '[Admin Only] Soft delete an athlete profile.' })
    @ApiOkResponse({ description: 'Athlete deleted successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async remove(@Param('id') id: string) {
        return this.athletesService.softDeleteAthlete(id);
    }

    @Post(':id/sports/:sportId')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Join a sport', description: '[Admin, Self] Add an athlete to a sport.' })
    @ApiCreatedResponse({ description: 'Joined sport successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires correct role or ownership' })
    @ApiBody({ schema: { type: 'object', properties: { isPrimary: { type: 'boolean' } } } })
    async joinSport(
        @Param('id') id: string, 
        @Param('sportId') sportId: string, 
        @Body('isPrimary') isPrimary: boolean,
        @CurrentUser() user: any
    ) {
        // Ownership check: athletes can only join sports on their own profile
        if (user.role === UserRole.ATHLETE && user.id !== id) {
            throw new ForbiddenException('You can only join sports for yourself');
        }
        return this.athletesService.joinSport(id, sportId, isPrimary);
    }

    @Delete(':id/sports/:sportId')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Leave a sport', description: '[Admin, Self] Remove an athlete from a sport.' })
    @ApiOkResponse({ description: 'Left sport successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires correct role or ownership' })
    async leaveSport(
        @Param('id') id: string, 
        @Param('sportId') sportId: string,
        @CurrentUser() user: any
    ) {
        if (user.role === UserRole.ATHLETE && user.id !== id) {
            throw new ForbiddenException('You can only leave sports for yourself');
        }
        return this.athletesService.leaveSport(id, sportId);
    }
}
