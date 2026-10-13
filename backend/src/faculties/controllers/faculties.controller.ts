import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { FacultiesService } from '../services/faculties.service';
import { Public } from '../../common/decorators/public.decorator';
import { PaginationDto } from '../../common/utils/helpers.util';
import { FacultyWithDepartmentsResponseDto } from '../dto/faculty-with-departments.dto';

@ApiTags('Faculties')
@Controller('faculties')
export class FacultiesController {
    constructor(private readonly facultiesService: FacultiesService) {}

    @Get('with-departments')
    @Public()
    @ApiOperation({ summary: 'Get all faculties and their departments', description: '[Public] Fetch all faculties along with their corresponding departments.' })
    @ApiOkResponse({ description: 'Returns a list of faculties with departments', type: [FacultyWithDepartmentsResponseDto] })
    async findAllWithDepartments() {
        return this.facultiesService.findAllWithDepartments();
    }

    @Get()
    @Public()
    @ApiOperation({ summary: 'Get all faculties', description: '[Public] Retrieve a list of all faculties.' })
    @ApiOkResponse({ description: 'Returns a list of faculties' })
    async findAll(@Query() query: PaginationDto) {
        return this.facultiesService.findAll(query || {});
    }

    @Get(':id')
    @Public()
    @ApiOperation({ summary: 'Get a faculty by ID', description: '[Public] Fetch a specific faculty using its UUID.' })
    @ApiOkResponse({ description: 'Returns a faculty' })
    @ApiNotFoundResponse({ description: 'Faculty not found' })
    async findOne(@Param('id') id: string) {
        return this.facultiesService.findById(id);
    }

    @Get('code/:code')
    @Public()
    @ApiOperation({ summary: 'Get a faculty by code', description: '[Public] Fetch a specific faculty using its unique code.' })
    @ApiOkResponse({ description: 'Returns a faculty' })
    @ApiNotFoundResponse({ description: 'Faculty not found' })
    async findByCode(@Param('code') code: string) {
        return this.facultiesService.findByCode(code);
    }
}

