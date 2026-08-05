import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { CompetitionsService } from '../services/competitions.service';
import { CreateCompetitionDto } from '../dto/create-competition.dto';
import { UpdateCompetitionDto } from '../dto/update-competition.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Competitions')
@Controller('competitions')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class CompetitionsController {
    constructor(private readonly competitionsService: CompetitionsService) {}

    @Post()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Create a new competition (Admin, Coach)' })
    @ApiCreatedResponse({ description: 'Competition created successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async create(@Body() dto: CreateCompetitionDto, @CurrentUser() user: any) {
        return this.competitionsService.createCompetition(dto, user.id);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get all competitions' })
    @ApiOkResponse({ description: 'Returns a list of competitions' })
    async findAll(@Query() query: PaginationDto) {
        return this.competitionsService.findAll(query);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get a competition by ID' })
    @ApiOkResponse({ description: 'Returns a competition' })
    @ApiNotFoundResponse({ description: 'Competition not found' })
    async findOne(@Param('id') id: string) {
        return this.competitionsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Update a competition (Admin, Coach)' })
    @ApiOkResponse({ description: 'Competition updated successfully' })
    @ApiNotFoundResponse({ description: 'Competition not found' })
    async update(
        @Param('id') id: string, 
        @Body() dto: UpdateCompetitionDto, 
        @CurrentUser() user: any
    ) {
        return this.competitionsService.updateCompetition(id, dto, user.id);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete a competition (Admin only)' })
    @ApiOkResponse({ description: 'Competition deleted successfully' })
    @ApiNotFoundResponse({ description: 'Competition not found' })
    async remove(@Param('id') id: string) {
        return this.competitionsService.softDeleteCompetition(id);
    }
}
