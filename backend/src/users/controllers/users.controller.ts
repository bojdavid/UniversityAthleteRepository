import { Controller, Post, Body, Patch, Param, UseGuards, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from '../services/users.service';
import { CreateAdminRequestDto } from '../dto/create-admin-request.dto';
import { AccountStatus, UserRole } from '../../common/entities/base.entity';
import { MockAuthGuard } from '../../common/guards/mock-auth.guard';
import { UpdateAdminProfileDto } from '../../sports-administrators/dto/update-admin-profile.dto';

@ApiTags('Users Administration')
@Controller('users')
@UseGuards(MockAuthGuard)
@ApiBearerAuth()
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post('admin')
    @ApiOperation({ summary: 'Create a new admin user' })
    @ApiResponse({ status: 201, description: 'Admin created successfully' })
    @ApiResponse({ status: 409, description: 'Email already exists' })
    async createAdmin(@Body() createAdminDto: CreateAdminRequestDto) {
        const data = await this.usersService.createAdmin(createAdminDto);
        return {
            success: true,
            message: 'Admin created successfully',
            data,
        };
    }

    @Patch('admin/:id')
    @ApiOperation({ summary: 'Update admin profile' })
    @ApiResponse({ status: 200, description: 'Admin updated successfully' })
    @ApiResponse({ status: 404, description: 'Admin profile not found' })
    async updateAdmin(
        @Param('id') id: string,
        @Body() updateAdminDto: UpdateAdminProfileDto,
    ) {
        const data = await this.usersService.updateAdmin(id, updateAdminDto);
        return {
            success: true,
            message: 'Admin updated successfully',
            data,
        };
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Change user account status (Activate/Suspend)' })
    @ApiResponse({ status: 200, description: 'Status changed successfully' })
    async changeStatus(
        @Param('id') id: string,
        @Body('status') status: AccountStatus,
    ) {
        const data = await this.usersService.changeAccountStatus(id, status);
        return {
            success: true,
            message: data.message,
            data: {},
        };
    }

    @Patch(':id/password')
    @ApiOperation({ summary: 'Reset user password' })
    @ApiResponse({ status: 200, description: 'Password reset successfully' })
    async resetPassword(
        @Param('id') id: string,
        @Body('newPassword') newPassword: string,
    ) {
        const data = await this.usersService.resetPassword(id, newPassword);
        return {
            success: true,
            message: data.message,
            data: {},
        };
    }

    @Patch(':id/role')
    @ApiOperation({ summary: 'Change user role' })
    @ApiResponse({ status: 200, description: 'Role changed successfully' })
    async changeRole(
        @Param('id') id: string,
        @Body('role') role: UserRole,
    ) {
        const data = await this.usersService.changeRole(id, role);
        return {
            success: true,
            message: data.message,
            data: {},
        };
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Soft delete a user' })
    @ApiResponse({ status: 200, description: 'User deleted successfully' })
    async softDeleteUser(@Param('id') id: string) {
        const data = await this.usersService.softDeleteUser(id);
        return {
            success: true,
            message: data.message,
            data: {},
        };
    }
}
