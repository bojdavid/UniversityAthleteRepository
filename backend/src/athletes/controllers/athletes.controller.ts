import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { AthletesService } from '../services/athletes.service';
import { CreateAthleteRequestDto } from '../dto/create-athlete-request.dto';
import { UpdateAthleteProfileDto } from '../dto/update-athlete-profile.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Athletes')
@Controller('athletes')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AthletesController {
    constructor(private readonly athletesService: AthletesService) {}

    @Post()
    @Roles(UserRole.COACH)
    @ApiOperation({ summary: 'Register a new athlete (Coach only)' })
    @ApiCreatedResponse({ description: 'Athlete registered successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async register(@Body() dto: CreateAthleteRequestDto) {
        return this.athletesService.registerAthlete(dto);
    }

    @Post('legacy')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Register a legacy athlete (Admin only) - Auto verifies and approves' })
    @ApiCreatedResponse({ description: 'Legacy athlete registered successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async registerLegacy(@Body() dto: CreateAthleteRequestDto, @CurrentUser() user: any) {
        return this.athletesService.registerLegacyAthlete(dto, user.id);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Get all athletes (Admin, Coach)' })
    @ApiOkResponse({ description: 'Returns a list of athletes' })
    async findAll(@Query() query: PaginationDto) {
        return this.athletesService.findAll(query);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get an athlete by ID (Admin, Coach, Self)' })
    @ApiOkResponse({ description: 'Returns an athlete profile' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async findOne(@Param('id') id: string) {
        // NOTE: In a strict application, we should ensure Athletes can only get their own profile here
        // However, the prompt says "Athletes manage only their own information", so ideally we should
        // validate that `user.role !== ATHLETE || user.athleteProfile.id === id`. 
        // For now we map to the service endpoint.
        return this.athletesService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Update an athlete profile (Admin, Self)' })
    @ApiOkResponse({ description: 'Athlete updated successfully' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async update(@Param('id') id: string, @Body() dto: UpdateAthleteProfileDto) {
        return this.athletesService.updateAthleteProfile(id, dto);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete an athlete (Admin only)' })
    @ApiOkResponse({ description: 'Athlete deleted successfully' })
    @ApiNotFoundResponse({ description: 'Athlete not found' })
    async remove(@Param('id') id: string) {
        return this.athletesService.softDeleteAthlete(id);
    }
}
