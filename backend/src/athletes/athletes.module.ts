import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AthletesController } from './controllers/athletes.controller';
import { AthletesService } from './services/athletes.service';
import { AthleteSportsService } from './services/athlete-sports.service';
import { AthleteRegistrationService } from './services/athlete-registration.service';
import { VerificationService } from './services/verification.service';
import { AthleteProfile } from './entities/athlete-profile.entity';
import { AthleteSport } from './entities/athlete-sport.entity';
import { AthleteStatistics } from './entities/athlete-statistics.entity';
import { AthleteProfileRepository } from './repositories/athlete-profile.repository';
import { AthleteSportRepository } from './repositories/athlete-sport.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { DocumentRepository } from '../documents/repositories/document.repository';
import { User } from '../users/entities/user.entity';
import { Document } from '../documents/entities/document.entity';
import { AdminProfile } from '../sports-administrators/entities/admin-profile.entity';
import { AdminProfileRepository } from '../sports-administrators/repositories/admin-profile.repository';
import { CoachProfile } from '../coaches/entities/coach-profile.entity';
import { CoachProfileRepository } from '../coaches/repositories/coach-profile.repository';
import { CaptainHistory } from './entities/captain-history.entity';
import { SportsModule } from '../sports/sports.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            AthleteProfile,
            AthleteSport,
            AthleteStatistics,
            User,
            Document,
            AdminProfile,
            CoachProfile,
            CaptainHistory,
        ]),
        SportsModule,
    ],
    controllers: [AthletesController],
    providers: [
        AthletesService,
        AthleteSportsService,
        AthleteRegistrationService,
        VerificationService,
        AthleteProfileRepository,
        AthleteSportRepository,
        UserRepository,
        DocumentRepository,
        AdminProfileRepository,
        CoachProfileRepository,
    ],
    exports: [
        AthletesService,
        AthleteSportsService,
        AthleteRegistrationService,
        VerificationService,
        AthleteProfileRepository,
        AthleteSportRepository,
    ],
})
export class AthletesModule {}
