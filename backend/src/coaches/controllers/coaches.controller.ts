import { Controller, Post, Body, Patch, Param, UseGuards, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CoachesService } from '../services/coaches.service';
import { CreateCoachRequestDto } from '../dto/create-coach-request.dto';
import { UpdateCoachProfileDto } from '../dto/update-coach-profile.dto';
import { CreateCoachSportDto } from '../dto/create-coach-sport.dto';
import { MockAuthGuard } from '../../common/guards/mock-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole } from '../../common/entities/base.entity';

@ApiTags('Coaches')
@Controller('coaches')
@UseGuards(MockAuthGuard, RolesGuard)
@ApiBearerAuth()
export class CoachesController {
    constructor(private readonly coachesService: CoachesService) {}

    @Post('register')
    @Roles(UserRole.SPORTS_ADMIN) // Assuming only admins can register coaches
    @ApiOperation({ summary: 'Register a new coach' })
    @ApiResponse({ status: 201, description: 'Coach registered successfully' })
    @ApiResponse({ status: 409, description: 'Email or staff ID already exists' })
    async registerCoach(@Body() createCoachDto: CreateCoachRequestDto) {
        const data = await this.coachesService.registerCoach(createCoachDto);
        return {
            success: true,
            message: 'Coach registered successfully',
            data,
        };
    }

    @Patch(':id/profile')
    @Roles(UserRole.COACH, UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update coach profile' })
    @ApiResponse({ status: 200, description: 'Profile updated successfully' })
    async updateProfile(
        @Param('id') id: string,
        @Body() updateDto: UpdateCoachProfileDto,
    ) {
        const data = await this.coachesService.updateCoachProfile(id, updateDto);
        return {
            success: true,
            message: 'Coach profile updated successfully',
            data,
        };
    }

    @Post('sports')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Assign a coach to a sport' })
    @ApiResponse({ status: 201, description: 'Coach assigned to sport successfully' })
    async assignCoachToSport(@Body() dto: CreateCoachSportDto) {
        const data = await this.coachesService.assignCoachToSport(dto);
        return {
            success: true,
            message: 'Coach assigned to sport successfully',
            data,
        };
    }

    @Delete(':id/sports/:sportId')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Remove a coach from a sport' })
    @ApiResponse({ status: 200, description: 'Coach removed from sport successfully' })
    async removeCoachFromSport(
        @Param('id') id: string,
        @Param('sportId') sportId: string,
    ) {
        const data = await this.coachesService.removeCoachFromSport(id, sportId);
        return {
            success: true,
            message: 'Coach removed from sport successfully',
            data,
        };
    }

    @Patch(':id/suspend')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Suspend a coach' })
    @ApiResponse({ status: 200, description: 'Coach suspended successfully' })
    async suspendCoach(@Param('id') id: string) {
        const data = await this.coachesService.suspendCoach(id);
        return {
            success: true,
            message: 'Coach suspended successfully',
            data,
        };
    }

    @Patch(':id/activate')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Activate a coach' })
    @ApiResponse({ status: 200, description: 'Coach activated successfully' })
    async activateCoach(@Param('id') id: string) {
        const data = await this.coachesService.activateCoach(id);
        return {
            success: true,
            message: 'Coach activated successfully',
            data,
        };
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Soft delete a coach' })
    @ApiResponse({ status: 200, description: 'Coach deleted successfully' })
    async softDeleteCoach(@Param('id') id: string) {
        const data = await this.coachesService.softDeleteCoach(id);
        return {
            success: true,
            message: 'Coach deleted successfully',
            data,
        };
    }
}
