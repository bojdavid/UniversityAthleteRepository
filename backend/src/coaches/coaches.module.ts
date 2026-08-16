import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoachesController } from './controllers/coaches.controller';
import { CoachesService } from './services/coaches.service';
import { CoachSportsService } from './services/coach-sports.service';
import { CoachCaptainsService } from './services/coach-captains.service';
import { CoachProfile } from './entities/coach-profile.entity';
import { CoachSport } from './entities/coach-sport.entity';
import { CoachProfileRepository } from './repositories/coach-profile.repository';
import { CoachSportRepository } from './repositories/coach-sport.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { User } from '../users/entities/user.entity';
import { Sport } from '../sports/entities/sport.entity';
import { CaptainHistory } from '../athletes/entities/captain-history.entity';
import { CaptainHistoryRepository } from '../athletes/repositories/captain-history.repository';

@Module({
    imports: [TypeOrmModule.forFeature([CoachProfile, CoachSport, User, Sport, CaptainHistory])],
    controllers: [CoachesController],
    providers: [
        CoachesService,
        CoachSportsService,
        CoachCaptainsService,
        CoachProfileRepository,
        CoachSportRepository,
        UserRepository,
        CaptainHistoryRepository,
    ],
    exports: [
        CoachesService,
        CoachSportsService,
        CoachCaptainsService,
        CoachProfileRepository,
        CoachSportRepository,
        CaptainHistoryRepository,
    ],
})
export class CoachesModule {}
