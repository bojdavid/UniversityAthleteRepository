import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoachesController } from './controllers/coaches.controller';
import { CoachesService } from './services/coaches.service';
import { CoachProfile } from './entities/coach-profile.entity';
import { CoachSport } from './entities/coach-sport.entity';
import { CoachProfileRepository } from './repositories/coach-profile.repository';
import { CoachSportRepository } from './repositories/coach-sport.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { User } from '../users/entities/user.entity';
import { Sport } from '../sports/entities/sport.entity';

@Module({
    imports: [TypeOrmModule.forFeature([CoachProfile, CoachSport, User, Sport])],
    controllers: [CoachesController],
    providers: [CoachesService, CoachProfileRepository, CoachSportRepository, UserRepository],
    exports: [CoachesService, CoachProfileRepository, CoachSportRepository],
})
export class CoachesModule {}
