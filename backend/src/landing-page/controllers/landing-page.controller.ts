import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { LandingPageService } from '../services/landing-page.service';
import { LandingPageStatsDto } from '../dto/landing-page-stats.dto';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Landing Page')
@Controller(['landing-page', 'api/landing-page'])
export class LandingPageController {
    constructor(private readonly landingPageService: LandingPageService) {}

    @Get('stats')
    @Public()
    @ApiOperation({
        summary: 'Get public landing page statistics',
        description: '[Public] Retrieve aggregated platform metrics including registered athletes, passport photos, active sports, and sports breakdown.',
    })
    @ApiOkResponse({
        description: 'Aggregated statistics calculated directly from the database.',
        type: LandingPageStatsDto,
    })
    async getStats(): Promise<LandingPageStatsDto> {
        return this.landingPageService.getStats();
    }
}
