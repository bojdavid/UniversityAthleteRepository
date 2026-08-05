import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompetitionsController } from './controllers/competitions.controller';
import { CompetitionsService } from './services/competitions.service';
import { CompetitionRepository } from './repositories/competition.repository';
import { UserRepository } from '../users/repositories/user.repository';
import { Competition } from './entities/competition.entity';
import { User } from '../users/entities/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Competition, User])],
    controllers: [CompetitionsController],
    providers: [CompetitionsService, CompetitionRepository, UserRepository],
    exports: [CompetitionsService, CompetitionRepository],
})
export class CompetitionsModule {}
