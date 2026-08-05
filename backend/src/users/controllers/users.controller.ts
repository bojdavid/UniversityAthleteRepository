import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { UsersService } from '../services/users.service';
import { CreateAdminRequestDto } from '../dto/create-admin-request.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';
import { UpdateUserDto } from '../dto/update-user.dto';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post('admin')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Create a new Admin user (Admin only)' })
    @ApiCreatedResponse({ description: 'Admin user created successfully' })
    @ApiForbiddenResponse({ description: 'Forbidden' })
    async createAdmin(@Body() dto: CreateAdminRequestDto) {
        return this.usersService.createAdmin(dto);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Get all users (Admin only)' })
    @ApiOkResponse({ description: 'Returns a list of users' })
    async findAll(@Query() query: PaginationDto) {
        return this.usersService.findAll(query);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Get a user by ID' })
    @ApiOkResponse({ description: 'Returns a user' })
    @ApiNotFoundResponse({ description: 'User not found' })
    async findOne(@Param('id') id: string) {
        return this.usersService.findById(id);
    }

    @Patch(':id/admin-profile')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update an admin profile' })
    @ApiOkResponse({ description: 'Admin profile updated successfully' })
    @ApiNotFoundResponse({ description: 'Admin profile not found' })
    async updateAdmin(@Param('id') id: string, @Body() dto: any) {
        return this.usersService.updateAdmin(id, dto);
    }

    @Patch(':id/status')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Change user account status (Admin only)' })
    @ApiOkResponse({ description: 'Account status updated successfully' })
    async changeStatus(@Param('id') id: string, @Body('status') status: AccountStatus) {
        return this.usersService.changeAccountStatus(id, status);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete a user (Admin only)' })
    @ApiOkResponse({ description: 'User deleted successfully' })
    @ApiNotFoundResponse({ description: 'User not found' })
    async remove(@Param('id') id: string) {
        return this.usersService.softDeleteUser(id);
    }
}
