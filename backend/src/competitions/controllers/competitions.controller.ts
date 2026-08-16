import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { CompetitionsService } from '../services/competitions.service';
import { CreateCompetitionDto } from '../dto/create-competition.dto';
import { UpdateCompetitionDto } from '../dto/update-competition.dto';
import { CreateCompetitionCriteriaDto } from '../dto/create-competition-criteria.dto';
import { UpdateCompetitionCriteriaDto } from '../dto/update-competition-criteria.dto';
import { CreateCompetitionTypeDto } from '../dto/create-competition-type.dto';
import { UpdateCompetitionTypeDto } from '../dto/update-competition-type.dto';
import { ReviewSubmissionDto } from '../../common/dto/review-submission.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { UserRole, ReviewStatus } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Competitions')
@Controller('competitions')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class CompetitionsController {
    constructor(private readonly competitionsService: CompetitionsService) {}

    // =========================================================================
    // 1. COMPETITION TYPES
    // =========================================================================

    @Get('types')
    @Public()
    @ApiOperation({ summary: 'Get active competition types', description: '[Public] Retrieve standard competition types (NUGA, FISU, WAUG, etc.).' })
    async getCompetitionTypes() {
        return this.competitionsService.getCompetitionTypes();
    }

    @Get('types/all')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Get all competition types', description: '[Admin, Coach] List all competition types including inactive.' })
    async getAllCompetitionTypes() {
        return this.competitionsService.getAllCompetitionTypes();
    }

    @Post('types')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Create a competition type', description: '[Admin Only] Register a new competition type.' })
    async createCompetitionType(@Body() dto: CreateCompetitionTypeDto) {
        return this.competitionsService.createCompetitionType(dto);
    }

    @Patch('types/:id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update a competition type', description: '[Admin Only] Modify a competition type.' })
    async updateCompetitionType(@Param('id') id: string, @Body() dto: UpdateCompetitionTypeDto) {
        return this.competitionsService.updateCompetitionType(id, dto);
    }

    // =========================================================================
    // 2. COMPETITION CRITERIA (Coach-Managed Tournament Options)
    // =========================================================================

    @Get('criteria')
    @Public()
    @ApiOperation({ summary: 'Get competition criteria options', description: '[Public/Authenticated] List available tournament criteria options for athlete selection.' })
    async getCriteria(
        @Query('sportId') sportId?: string,
        @Query('competitionTypeId') competitionTypeId?: string,
        @Query('year') year?: number,
        @Query('isActive') isActive?: string,
    ) {
        return this.competitionsService.getCriteria({
            sportId,
            competitionTypeId,
            year: year ? Number(year) : undefined,
            isActive: isActive !== undefined ? isActive === 'true' : undefined,
        });
    }

    @Get('criteria/:id')
    @Public()
    @ApiOperation({ summary: 'Get competition criteria option by ID' })
    async getCriteriaById(@Param('id') id: string) {
        return this.competitionsService.getCriteriaById(id);
    }

    @Post('criteria')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Create competition criteria option', description: '[Coach, Captain, Admin] Define a new competition option athletes can pick from.' })
    async createCriteria(@Body() dto: CreateCompetitionCriteriaDto, @CurrentUser() user: any) {
        return this.competitionsService.createCriteria(dto, user);
    }

    @Patch('criteria/:id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Update competition criteria option', description: '[Coach, Captain, Admin] Update a tournament criteria option.' })
    async updateCriteria(@Param('id') id: string, @Body() dto: UpdateCompetitionCriteriaDto, @CurrentUser() user: any) {
        return this.competitionsService.updateCriteria(id, dto, user);
    }

    @Delete('criteria/:id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Soft delete competition criteria', description: '[Coach, Admin] Remove a competition criteria option.' })
    async deleteCriteria(@Param('id') id: string, @CurrentUser() user: any) {
        return this.competitionsService.deleteCriteria(id, user);
    }

    // =========================================================================
    // 3. ATHLETE COMPETITION PARTICIPATIONS
    // =========================================================================

    @Post()
    @Roles(UserRole.ATHLETE, UserRole.COACH, UserRole.SPORTS_ADMIN, 'captain')
    @ApiOperation({ summary: 'Record competition participation', description: '[Athlete, Coach, Admin] Submit an athlete competition record.' })
    async create(@Body() dto: CreateCompetitionDto, @CurrentUser() user: any) {
        return this.competitionsService.createCompetition(dto, user);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE, 'captain')
    @ApiOperation({ summary: 'List competitions', description: 'Retrieve paginated competitions with filters.' })
    async findAll(
        @Query() query: PaginationDto,
        @Query('athleteProfileId') athleteProfileId?: string,
        @Query('sportId') sportId?: string,
        @Query('reviewStatus') reviewStatus?: ReviewStatus,
        @Query('year') year?: number,
        @Query('competitionTypeId') competitionTypeId?: string,
    ) {
        return this.competitionsService.findAll(query, {
            athleteProfileId,
            sportId,
            reviewStatus,
            year: year ? Number(year) : undefined,
            competitionTypeId,
        });
    }

    @Get('pending')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Get pending competitions queue', description: '[Coach, Captain, Admin] Retrieve competitions awaiting review.' })
    async getPendingCompetitions(@CurrentUser() user: any) {
        return this.competitionsService.findPendingReviewForUser(user);
    }

    @Get('athlete/:athleteProfileId')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE, 'captain')
    @ApiOperation({ summary: 'Get athlete competitions', description: 'Retrieve all competitions for a specific athlete.' })
    async getAthleteCompetitions(
        @Param('athleteProfileId') athleteProfileId: string,
        @Query() query: PaginationDto,
        @Query('reviewStatus') reviewStatus?: ReviewStatus,
    ) {
        return this.competitionsService.findAll(query, { athleteProfileId, reviewStatus });
    }

    // =========================================================================
    // 4. PERFORMANCE TRACKING & GROUPINGS
    // =========================================================================

    @Get('performance/athlete/:athleteProfileId')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE, 'captain')
    @ApiOperation({ summary: 'Get athlete performance analytics', description: 'Aggregated medals, competition history, and multi-dimensional groupings.' })
    async getAthletePerformance(@Param('athleteProfileId') athleteProfileId: string, @CurrentUser() user: any) {
        return this.competitionsService.getAthletePerformance(athleteProfileId, user);
    }

    @Get('performance/public/:athleteProfileId')
    @Public()
    @ApiOperation({ summary: 'Get public athlete performance', description: '[Public] Aggregated performance data for approved items only.' })
    async getPublicAthletePerformance(@Param('athleteProfileId') athleteProfileId: string) {
        return this.competitionsService.getPublicAthletePerformance(athleteProfileId);
    }

    // =========================================================================
    // 5. DETAIL, UPDATE, REVIEW & DELETE
    // =========================================================================

    @Get(':id')
    @Public()
    @ApiOperation({ summary: 'Get competition by ID' })
    async findOne(@Param('id') id: string) {
        return this.competitionsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.ATHLETE, UserRole.COACH, UserRole.SPORTS_ADMIN, 'captain')
    @ApiOperation({ summary: 'Update competition record' })
    async update(@Param('id') id: string, @Body() dto: UpdateCompetitionDto, @CurrentUser() user: any) {
        return this.competitionsService.updateCompetition(id, dto, user);
    }

    @Patch(':id/review')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Review competition participation', description: '[Coach, Captain, Admin] Approve, reject, or return record with comments.' })
    async reviewCompetition(
        @Param('id') id: string,
        @Body() dto: ReviewSubmissionDto,
        @CurrentUser() user: any,
    ) {
        return this.competitionsService.reviewCompetition(id, dto.status, dto.reviewComments, user);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Soft delete competition record' })
    async remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.competitionsService.softDeleteCompetition(id, user);
    }
}
