import { Module } from '@nestjs/common';
import { LandingPageController } from './controllers/landing-page.controller';
import { LandingPageService } from './services/landing-page.service';

@Module({
    controllers: [LandingPageController],
    providers: [LandingPageService],
    exports: [LandingPageService],
})
export class LandingPageModule {}
