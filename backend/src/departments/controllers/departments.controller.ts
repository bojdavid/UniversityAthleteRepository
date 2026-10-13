import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { DepartmentsService } from '../services/departments.service';
import { Public } from '../../common/decorators/public.decorator';
import { PaginationDto } from '../../common/utils/helpers.util';

@ApiTags('Departments')
@Controller('departments')
export class DepartmentsController {
    constructor(private readonly departmentsService: DepartmentsService) {}

    @Get()
    @Public()
    @ApiOperation({ summary: 'Get all departments', description: '[Public] Retrieve a list of all departments.' })
    @ApiOkResponse({ description: 'Returns a list of departments' })
    async findAll(@Query() query: PaginationDto) {
        return this.departmentsService.findAll(query || {});
    }

    @Get(':id')
    @Public()
    @ApiOperation({ summary: 'Get a department by ID', description: '[Public] Fetch a specific department using its UUID.' })
    @ApiOkResponse({ description: 'Returns a department' })
    @ApiNotFoundResponse({ description: 'Department not found' })
    async findOne(@Param('id') id: string) {
        return this.departmentsService.findById(id);
    }

    @Get('code/:code')
    @Public()
    @ApiOperation({ summary: 'Get a department by code', description: '[Public] Fetch a specific department using its unique code.' })
    @ApiOkResponse({ description: 'Returns a department' })
    @ApiNotFoundResponse({ description: 'Department not found' })
    async findByCode(@Param('code') code: string) {
        return this.departmentsService.findByCode(code);
    }

    @Get('faculty/:facultyId')
    @Public()
    @ApiOperation({ summary: 'Get departments by faculty ID', description: '[Public] Fetch all departments belonging to a specific faculty.' })
    @ApiOkResponse({ description: 'Returns a list of departments for the specified faculty' })
    async findByFaculty(@Param('facultyId') facultyId: string, @Query() query: PaginationDto) {
        return this.departmentsService.findByFaculty(facultyId, query || {});
    }
}

