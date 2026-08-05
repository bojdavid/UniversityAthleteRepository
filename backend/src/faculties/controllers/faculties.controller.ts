import { Controller, Get, Param, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiOkResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { FacultiesService } from '../services/faculties.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Faculties')
@Controller('faculties')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class FacultiesController {
    constructor(private readonly facultiesService: FacultiesService) {}

    @Get()
    @ApiOperation({ summary: 'Get all faculties' })
    @ApiOkResponse({ description: 'Returns a list of faculties' })
    async findAll(@Query() query: any) {
        return this.facultiesService.findAll(query || {});
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a faculty by ID' })
    @ApiOkResponse({ description: 'Returns a faculty' })
    @ApiNotFoundResponse({ description: 'Faculty not found' })
    async findOne(@Param('id') id: string) {
        return this.facultiesService.findById(id);
    }

    @Get('code/:code')
    @ApiOperation({ summary: 'Get a faculty by code' })
    @ApiOkResponse({ description: 'Returns a faculty' })
    @ApiNotFoundResponse({ description: 'Faculty not found' })
    async findByCode(@Param('code') code: string) {
        return this.facultiesService.findByCode(code);
    }
}
