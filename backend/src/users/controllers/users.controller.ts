import { Controller, Post, Get, Patch, Delete, Param, Body, UseGuards, Query, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { UsersService } from '../services/users.service';
import { CreateAdminRequestDto } from '../dto/create-admin-request.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';
import { PaginationDto } from '../../common/utils/helpers.util';
import { UpdateUserDto } from '../dto/update-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ApiConsumes, ApiBody } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
@UseGuards(RolesGuard)
@ApiBearerAuth()
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post('admin')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Create a new Admin user', description: '[Admin Only] Register a new administrator into the system.' })
    @ApiCreatedResponse({ description: 'Admin user created successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    async createAdmin(@Body() dto: CreateAdminRequestDto) {
        return this.usersService.createAdmin(dto);
    }

    @Post('me/profile-image')
    @UseInterceptors(FileInterceptor('file'))
    @ApiOperation({ summary: 'Upload profile image', description: 'Upload a new profile image for the current user.' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                },
            },
        },
    })
    @ApiOkResponse({ description: 'Image uploaded successfully' })
    async uploadProfileImage(@UploadedFile() file: Express.Multer.File, @CurrentUser() user: any) {
        return this.usersService.uploadProfileImage(user.id, file);
    }

    @Get()
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Get all users', description: '[Admin Only] Retrieve a paginated list of all users.' })
    @ApiOkResponse({ description: 'Returns a list of users' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    async findAll(@Query() query: PaginationDto) {
        return this.usersService.findAll(query);
    }

    @Get(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Get a user by ID', description: '[Admin Only] Fetch a specific user by their ID.' })
    @ApiOkResponse({ description: 'Returns a user' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'User not found' })
    async findOne(@Param('id') id: string) {
        return this.usersService.findById(id);
    }

    @Patch(':id/admin-profile')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Update an admin profile', description: '[Admin Only] Update details of an admin user.' })
    @ApiOkResponse({ description: 'Admin profile updated successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'Admin profile not found' })
    async updateAdmin(@Param('id') id: string, @Body() dto: any) {
        return this.usersService.updateAdmin(id, dto);
    }

    @Patch(':id/status')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Change user account status', description: '[Admin Only] Suspend or activate a user account.' })
    @ApiOkResponse({ description: 'Account status updated successfully' })
    @ApiBadRequestResponse({ description: 'Validation failed' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'User not found' })
    async changeStatus(@Param('id') id: string, @Body('status') status: AccountStatus) {
        return this.usersService.changeAccountStatus(id, status);
    }

    @Delete(':id')
    @Roles(UserRole.SPORTS_ADMIN)
    @ApiOperation({ summary: 'Delete a user', description: '[Admin Only] Soft delete a user from the system.' })
    @ApiOkResponse({ description: 'User deleted successfully' })
    @ApiUnauthorizedResponse({ description: 'Unauthorized' })
    @ApiForbiddenResponse({ description: 'Forbidden - Requires SPORTS_ADMIN role' })
    @ApiNotFoundResponse({ description: 'User not found' })
    async remove(@Param('id') id: string) {
        return this.usersService.softDeleteUser(id);
    }
}
