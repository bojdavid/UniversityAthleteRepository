import { Controller, Get, Param, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { DepartmentsService } from '../services/departments.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Departments')
@Controller('departments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class DepartmentsController {
    constructor(private readonly departmentsService: DepartmentsService) {}

    @Get()
    @ApiOperation({ summary: 'Get all departments' })
    @ApiOkResponse({ description: 'Returns a list of departments' })
    async findAll(@Query() query: any) {
        return this.departmentsService.findAll(query || {});
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a department by ID' })
    @ApiOkResponse({ description: 'Returns a department' })
    @ApiNotFoundResponse({ description: 'Department not found' })
    async findOne(@Param('id') id: string) {
        return this.departmentsService.findById(id);
    }

    @Get('code/:code')
    @ApiOperation({ summary: 'Get a department by code' })
    @ApiOkResponse({ description: 'Returns a department' })
    @ApiNotFoundResponse({ description: 'Department not found' })
    async findByCode(@Param('code') code: string) {
        return this.departmentsService.findByCode(code);
    }

    @Get('faculty/:facultyId')
    @ApiOperation({ summary: 'Get departments by faculty ID' })
    @ApiOkResponse({ description: 'Returns a list of departments for the specified faculty' })
    async findByFaculty(@Param('facultyId') facultyId: string, @Query() query: any) {
        return this.departmentsService.findByFaculty(facultyId, query || {});
    }
}
