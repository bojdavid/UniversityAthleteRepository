import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { SportsService } from '../services/sports.service';
import { CreateSportDto } from '../dto/create-sport.dto';
import { UpdateSportDto } from '../dto/update-sport.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Sports')
@Controller('sports')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class SportsController {
    constructor(private readonly sportsService: SportsService) {}

    @Post()
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Create a new sport (Admin only)' })
    @ApiCreatedResponse({ description: 'Sport created successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async create(@Body() dto: CreateSportDto) {
        return this.sportsService.createSport(dto);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get all sports' })
    @ApiOkResponse({ description: 'Returns a list of sports' })
    async findAll(@Query() query: PaginationDto) {
        return this.sportsService.findAll(query);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN, UserRole.COACH, UserRole.ATHLETE)
    @ApiOperation({ summary: 'Get a sport by ID' })
    @ApiOkResponse({ description: 'Returns a sport' })
    @ApiNotFoundResponse({ description: 'Sport not found' })
    async findOne(@Param('id') id: string) {
        return this.sportsService.findById(id);
    }

    @Patch(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update a sport (Admin only)' })
    @ApiOkResponse({ description: 'Sport updated successfully' })
    @ApiNotFoundResponse({ description: 'Sport not found' })
    async update(
        @Param('id') id: string, 
        @Body() dto: UpdateSportDto, 
    ) {
        return this.sportsService.updateSport(id, dto);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete a sport (Admin only)' })
    @ApiOkResponse({ description: 'Sport deleted successfully' })
    @ApiNotFoundResponse({ description: 'Sport not found' })
    async remove(@Param('id') id: string) {
        return this.sportsService.softDeleteSport(id);
    }
}
