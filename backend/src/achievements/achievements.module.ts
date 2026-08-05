import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Achievement } from './entities/achievement.entity';
import { AchievementType } from './entities/achievement-type.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Achievement, AchievementType])],
    controllers: [],
    providers: [],
    exports: [],
})
export class AchievementsModule {}
