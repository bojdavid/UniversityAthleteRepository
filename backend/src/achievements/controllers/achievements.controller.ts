import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AchievementsService } from '../services/achievements.service';
import { CreateAchievementDto } from '../dto/create-achievement.dto';
import { UpdateAchievementDto } from '../dto/update-achievement.dto';
import { ReviewSubmissionDto } from '../../common/dto/review-submission.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { UserRole, ReviewStatus } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Achievements')
@Controller('achievements')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class AchievementsController {
    constructor(private readonly achievementsService: AchievementsService) {}

    @Get('types')
    @Public()
    @ApiOperation({ summary: 'Get active achievement types', description: '[Public] Retrieve predefined achievement types (Gold Medal, MVP, etc.).' })
    async getAchievementTypes() {
        return this.achievementsService.getAchievementTypes();
    }

    @Post()
    @Roles(UserRole.ATHLETE, UserRole.COACH, UserRole.SPORTS_ADMIN, 'captain')
    @ApiOperation({ summary: 'Submit an achievement', description: '[Athlete, Coach, Admin] Record a new tournament achievement or medal.' })
    async create(@Body() dto: CreateAchievementDto, @CurrentUser() user: any) {
        return this.achievementsService.createAchievement(dto, user);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE, 'captain')
    @ApiOperation({ summary: 'List achievements', description: 'Retrieve paginated achievements with filters.' })
    async findAll(
        @Query() query: PaginationDto,
        @Query('athleteProfileId') athleteProfileId?: string,
        @Query('sportId') sportId?: string,
        @Query('reviewStatus') reviewStatus?: ReviewStatus,
        @Query('medalResult') medalResult?: string,
        @Query('year') year?: number,
    ) {
        return this.achievementsService.findAll(query, {
            athleteProfileId,
            sportId,
            reviewStatus,
            medalResult,
            year: year ? Number(year) : undefined,
        });
    }

    @Get('pending')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Get pending achievements queue', description: '[Coach, Captain, Admin] Retrieve achievements awaiting verification.' })
    async getPendingAchievements(@CurrentUser() user: any) {
        return this.achievementsService.findPendingReviewForUser(user);
    }

    @Get('athlete/:athleteProfileId')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE, 'captain')
    @ApiOperation({ summary: 'Get athlete achievements', description: 'Retrieve achievements for a specific athlete.' })
    async getAthleteAchievements(
        @Param('athleteProfileId') athleteProfileId: string,
        @Query() query: PaginationDto,
        @Query('reviewStatus') reviewStatus?: ReviewStatus,
    ) {
        return this.achievementsService.findAll(query, { athleteProfileId, reviewStatus });
    }

    @Get(':id')
    @Public()
    @ApiOperation({ summary: 'Get achievement by ID' })
    async findOne(@Param('id') id: string) {
        return this.achievementsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.ATHLETE, UserRole.COACH, UserRole.SPORTS_ADMIN, 'captain')
    @ApiOperation({ summary: 'Update achievement', description: '[Athlete, Coach, Admin] Update details of an achievement submission.' })
    async update(@Param('id') id: string, @Body() dto: UpdateAchievementDto, @CurrentUser() user: any) {
        return this.achievementsService.updateAchievement(id, dto, user);
    }

    @Patch(':id/review')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, 'captain')
    @ApiOperation({ summary: 'Review/verify achievement', description: '[Coach, Captain, Admin] Approve, reject, or return achievement with comments.' })
    async reviewAchievement(
        @Param('id') id: string,
        @Body() dto: ReviewSubmissionDto,
        @CurrentUser() user: any,
    ) {
        return this.achievementsService.reviewAchievement(id, dto.status, dto.reviewComments, user);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Delete achievement' })
    async remove(@Param('id') id: string, @CurrentUser() user: any) {
        return this.achievementsService.softDeleteAchievement(id, user);
    }
}
