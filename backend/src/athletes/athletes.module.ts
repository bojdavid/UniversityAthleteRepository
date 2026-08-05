import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AthletesController } from './controllers/athletes.controller';
import { AthletesService } from './services/athletes.service';
import { AthleteProfile } from './entities/athlete-profile.entity';
import { AthleteProfileRepository } from './repositories/athlete-profile.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { DocumentRepository } from '../documents/repositories/document.repository';
import { User } from '../users/entities/user.entity';
import { Document } from '../documents/entities/document.entity';
import { AdminProfile } from '../sports-administrators/entities/admin-profile.entity';
import { AdminProfileRepository } from '../sports-administrators/repositories/admin-profile.repository';

@Module({
    imports: [TypeOrmModule.forFeature([AthleteProfile, User, Document, AdminProfile])],
    controllers: [AthletesController],
    providers: [AthletesService, AthleteProfileRepository, UserRepository, DocumentRepository, AdminProfileRepository],
    exports: [AthletesService, AthleteProfileRepository],
})
export class AthletesModule {}
