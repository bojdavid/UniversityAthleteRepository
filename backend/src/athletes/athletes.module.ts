import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AthletesController } from './controllers/athletes.controller';
import { AthletesService } from './services/athletes.service';
import { VerificationService } from './services/verification.service';
import { AthleteProfile } from './entities/athlete-profile.entity';
import { AthleteSport } from './entities/athlete-sport.entity';
import { AthleteStatistics } from './entities/athlete-statistics.entity';
import { AthleteProfileRepository } from './repositories/athlete-profile.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { DocumentRepository } from '../documents/repositories/document.repository';
import { User } from '../users/entities/user.entity';
import { Document } from '../documents/entities/document.entity';
import { AdminProfile } from '../sports-administrators/entities/admin-profile.entity';
import { AdminProfileRepository } from '../sports-administrators/repositories/admin-profile.repository';

@Module({
    imports: [TypeOrmModule.forFeature([AthleteProfile, AthleteSport, AthleteStatistics, User, Document, AdminProfile])],
    controllers: [AthletesController],
    providers: [AthletesService, VerificationService, AthleteProfileRepository, UserRepository, DocumentRepository, AdminProfileRepository],
    exports: [AthletesService, VerificationService, AthleteProfileRepository],
})
export class AthletesModule {}
