import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SportsController } from './controllers/sports.controller';
import { SportsService } from './services/sports.service';
import { SportRepository } from './repositories/sport.repository';
import { Sport } from './entities/sport.entity';
import { CompetitionCategory } from './entities/competition-category.entity';
import { CompetitionLevel } from './entities/competition-level.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Sport, CompetitionCategory, CompetitionLevel])],
    controllers: [SportsController],
    providers: [SportsService, SportRepository],
    exports: [SportsService, SportRepository],
})
export class SportsModule {}
