import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { CompetitionsService } from '../services/competitions.service';
import { CreateCompetitionDto } from '../dto/create-competition.dto';
import { UpdateCompetitionDto } from '../dto/update-competition.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Competitions')
@Controller('competitions')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class CompetitionsController {
    constructor(private readonly competitionsService: CompetitionsService) {}

    @Post()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Create a new competition', description: '[Admin, Coach] Create a new competition record.' })
    @ApiCreatedResponse({ description: 'Competition created successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN or COACH role' })
    async create(@Body() dto: CreateCompetitionDto, @CurrentUser() user: any) {
        return this.competitionsService.createCompetition(dto, user.id);
    }

    @Get()
    @Public()
    @ApiOperation({ summary: 'Get all competitions', description: '[Public] Retrieve a paginated list of all competitions.' })
    @ApiOkResponse({ description: 'Returns a list of competitions' })
    async findAll(@Query() query: PaginationDto) {
        return this.competitionsService.findAll(query);
    }

    @Get(':id')
    @Public()
    @ApiOperation({ summary: 'Get a competition by ID', description: '[Public] Fetch a specific competition by ID.' })
    @ApiOkResponse({ description: 'Returns a competition' })
    @ApiNotFoundResponse({ description: 'Competition not found' })
    async findOne(@Param('id') id: string) {
        return this.competitionsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH)
    @ApiOperation({ summary: 'Update a competition', description: '[Admin, Coach] Update an existing competition record.' })
    @ApiOkResponse({ description: 'Competition updated successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN or COACH role' })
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
    @ApiOperation({ summary: 'Delete a competition', description: '[Admin Only] Soft delete a competition.' })
    @ApiOkResponse({ description: 'Competition deleted successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Competition not found' })
    async remove(@Param('id') id: string) {
        return this.competitionsService.softDeleteCompetition(id);
    }
}
