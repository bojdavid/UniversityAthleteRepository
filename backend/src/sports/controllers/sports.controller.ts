import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { SportsService } from '../services/sports.service';
import { CreateSportDto } from '../dto/create-sport.dto';
import { UpdateSportDto } from '../dto/update-sport.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Sports')
@Controller('sports')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class SportsController {
    constructor(private readonly sportsService: SportsService) {}

    @Post()
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Create a new sport', description: '[Admin Only] Register a new sport into the system.' })
    @ApiCreatedResponse({ description: 'Sport created successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    async create(@Body() dto: CreateSportDto) {
        return this.sportsService.createSport(dto);
    }

    @Get()
    @Public()
    @ApiOperation({ summary: 'Get all sports', description: '[Public] Retrieve a paginated list of all sports.' })
    @ApiOkResponse({ description: 'Returns a list of sports' })
    async findAll(@Query() query: PaginationDto) {
        return this.sportsService.findAll(query);
    }

    @Get(':id')
    @Public()
    @ApiOperation({ summary: 'Get a sport by ID', description: '[Public] Fetch a specific sport by its ID.' })
    @ApiOkResponse({ description: 'Returns a sport' })
    @ApiNotFoundResponse({ description: 'Sport not found' })
    async findOne(@Param('id') id: string) {
        return this.sportsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update a sport', description: '[Admin Only] Update an existing sport record.' })
    @ApiOkResponse({ description: 'Sport updated successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Sport not found' })
    async update(
        @Param('id') id: string, 
        @Body() dto: UpdateSportDto, 
    ) {
        return this.sportsService.updateSport(id, dto);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete a sport', description: '[Admin Only] Soft delete a sport.' })
    @ApiOkResponse({ description: 'Sport deleted successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Sport not found' })
    async remove(@Param('id') id: string) {
        return this.sportsService.softDeleteSport(id);
    }
}
