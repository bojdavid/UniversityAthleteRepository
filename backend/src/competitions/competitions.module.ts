import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompetitionsController } from './controllers/competitions.controller';
import { CompetitionsService } from './services/competitions.service';
import { CompetitionTypesService } from './services/competition-types.service';
import { CompetitionCriteriaService } from './services/competition-criteria.service';
import { CompetitionPerformanceService } from './services/competition-performance.service';
import { CompetitionRepository } from './repositories/competition.repository';
import { CompetitionCriteriaRepository } from './repositories/competition-criteria.repository';
import { CompetitionTypeRepository } from './repositories/competition-type.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { AthleteProfileRepository } from '../athletes/repositories/athlete-profile.repository';
import { CoachProfileRepository } from '../coaches/repositories/coach-profile.repository';
import { CaptainHistoryRepository } from '../athletes/repositories/captain-history.repository';
import { AchievementRepository } from '../achievements/repositories/achievement.repository';
import { Competition } from './entities/competition.entity';
import { CompetitionCriteria } from './entities/competition-criteria.entity';
import { CompetitionType } from './entities/competition-type.entity';
import { User } from '../users/entities/user.entity';
import { AthleteProfile } from '../athletes/entities/athlete-profile.entity';
import { CoachProfile } from '../coaches/entities/coach-profile.entity';
import { CaptainHistory } from '../athletes/entities/captain-history.entity';
import { Achievement } from '../achievements/entities/achievement.entity';
import { SportsModule } from '../sports/sports.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Competition,
            CompetitionCriteria,
            CompetitionType,
            User,
            AthleteProfile,
            CoachProfile,
            CaptainHistory,
            Achievement,
        ]),
        SportsModule,
    ],
    controllers: [CompetitionsController],
    providers: [
        CompetitionsService,
        CompetitionTypesService,
        CompetitionCriteriaService,
        CompetitionPerformanceService,
        CompetitionRepository,
        CompetitionCriteriaRepository,
        CompetitionTypeRepository,
        UserRepository,
        AthleteProfileRepository,
        CoachProfileRepository,
        CaptainHistoryRepository,
        AchievementRepository,
    ],
    exports: [
        CompetitionsService,
        CompetitionTypesService,
        CompetitionCriteriaService,
        CompetitionPerformanceService,
        CompetitionRepository,
        CompetitionCriteriaRepository,
        CompetitionTypeRepository,
    ],
})
export class CompetitionsModule {}
