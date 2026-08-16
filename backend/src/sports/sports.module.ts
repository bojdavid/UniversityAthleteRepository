import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SportsController } from './controllers/sports.controller';
import { SportsService } from './services/sports.service';
import { SportAccessService } from './services/sport-access.service';
import { SportRepository } from './repositories/sport.repository';
import { Sport } from './entities/sport.entity';
import { CompetitionCategory } from './entities/competition-category.entity';
import { CompetitionLevel } from './entities/competition-level.entity';
import { CoachProfile } from '../coaches/entities/coach-profile.entity';
import { AthleteProfile } from '../athletes/entities/athlete-profile.entity';
import { CaptainHistory } from '../athletes/entities/captain-history.entity';
import { CoachProfileRepository } from '../coaches/repositories/coach-profile.repository';
import { AthleteProfileRepository } from '../athletes/repositories/athlete-profile.repository';
import { CaptainHistoryRepository } from '../athletes/repositories/captain-history.repository';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Sport,
            CompetitionCategory,
            CompetitionLevel,
            CoachProfile,
            AthleteProfile,
            CaptainHistory,
        ]),
    ],
    controllers: [SportsController],
    providers: [
        SportsService,
        SportAccessService,
        SportRepository,
        CoachProfileRepository,
        AthleteProfileRepository,
        CaptainHistoryRepository,
    ],
    exports: [
        SportsService,
        SportAccessService,
        SportRepository,
    ],
})
export class SportsModule {}
