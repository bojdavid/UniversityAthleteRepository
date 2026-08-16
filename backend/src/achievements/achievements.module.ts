import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AchievementsController } from './controllers/achievements.controller';
import { AchievementsService } from './services/achievements.service';
import { AchievementRepository } from './repositories/achievement.repository';
import { AchievementTypeRepository } from './repositories/achievement-type.repository';
import { CompetitionCriteriaRepository } from '../competitions/repositories/competition-criteria.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { AthleteProfileRepository } from '../athletes/repositories/athlete-profile.repository';
import { Achievement } from './entities/achievement.entity';
import { AchievementType } from './entities/achievement-type.entity';
import { User } from '../users/entities/user.entity';
import { AthleteProfile } from '../athletes/entities/athlete-profile.entity';
import { CompetitionCriteria } from '../competitions/entities/competition-criteria.entity';
import { SportsModule } from '../sports/sports.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Achievement,
            AchievementType,
            User,
            AthleteProfile,
            CompetitionCriteria,
        ]),
        SportsModule,
    ],
    controllers: [AchievementsController],
    providers: [
        AchievementsService,
        AchievementRepository,
        AchievementTypeRepository,
        CompetitionCriteriaRepository,
        UserRepository,
        AthleteProfileRepository,
    ],
    exports: [
        AchievementsService,
        AchievementRepository,
        AchievementTypeRepository,
    ],
})
export class AchievementsModule {}
