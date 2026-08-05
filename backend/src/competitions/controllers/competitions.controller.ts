import { Controller, Post, Body, Patch, Param, UseGuards, Delete, Request } from '@nestjs/common';
import { CompetitionsService } from '../services/competitions.service';
import { MockAuthGuard } from '../../common/guards/mock-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, ReviewStatus } from '../../common/entities/base.entity';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { CreateCompetitionDto } from '../dto/create-competition.dto';
import { UpdateCompetitionDto } from '../dto/update-competition.dto';

@ApiTags('competitions')
@ApiBearerAuth()
@Controller('competitions')
export class CompetitionsController {
    constructor(private readonly competitionsService: CompetitionsService) {}

    @Post()
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.ATHLETE, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Create a competition record for an athlete' })
    async createCompetition(@Body() dto: CreateCompetitionDto, @Request() req: any) {
        return this.competitionsService.createCompetition(dto, req.user.sub);
    }

    @Patch(':id')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.ATHLETE, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update a competition record' })
    async updateCompetition(@Param('id') id: string, @Body() dto: UpdateCompetitionDto, @Request() req: any) {
        return this.competitionsService.updateCompetition(id, dto, req.user.sub);
    }

    @Patch(':id/review')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Review an athlete competition record' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                status: { type: 'string', enum: Object.values(ReviewStatus) },
                comments: { type: 'string', nullable: true },
            },
            required: ['status'],
        },
    })
    async reviewCompetition(
        @Param('id') id: string,
        @Body('status') status: ReviewStatus,
        @Body('comments') comments: string | null,
        @Request() req: any
    ) {
        return this.competitionsService.reviewCompetition(id, status, comments, req.user.sub);
    }

    @Delete(':id')
    @UseGuards(MockAuthGuard, RolesGuard)
    @Roles(UserRole.ATHLETE, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Soft delete a competition record' })
    async softDeleteCompetition(@Param('id') id: string) {
        return this.competitionsService.softDeleteCompetition(id);
    }
}
