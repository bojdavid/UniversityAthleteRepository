import { Controller, Post, Body, Patch, Param, UseGuards, Delete } from '@nestjs/common';
import { SportsService } from '../services/sports.service';
import { MockAuthGuard } from '../../common/guards/mock-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/entities/base.entity';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CreateSportDto } from '../dto/create-sport.dto';
import { UpdateSportDto } from '../dto/update-sport.dto';

@ApiTags('sports')
@ApiBearerAuth()
@Controller('sports')
export class SportsController {
    constructor(private readonly sportsService: SportsService) {}

    @Post()
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Create a new sport' })
    async createSport(@Body() dto: CreateSportDto) {
        return this.sportsService.createSport(dto);
    }

    @Patch(':id')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update a sport' })
    async updateSport(@Param('id') id: string, @Body() dto: UpdateSportDto) {
        return this.sportsService.updateSport(id, dto);
    }

    @Patch(':id/activate')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Activate or deactivate a sport' })
    async activateSport(@Param('id') id: string, @Body('isActive') isActive: boolean) {
        return this.sportsService.activateSport(id, isActive);
    }

    @Delete(':id')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Soft delete a sport' })
    async softDeleteSport(@Param('id') id: string) {
        return this.sportsService.softDeleteSport(id);
    }
}
