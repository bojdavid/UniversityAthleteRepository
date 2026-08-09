import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminProfile } from './entities/admin-profile.entity';
import { AdminProfileRepository } from './repositories/admin-profile.repository';
import { SportsAdministratorsService } from './services/sports-administrators.service';
import { SportsAdministratorsController } from './controllers/sports-administrators.controller';

@Module({
    imports: [TypeOrmModule.forFeature([AdminProfile])],
    controllers: [SportsAdministratorsController],
    providers: [SportsAdministratorsService, AdminProfileRepository],
    exports: [SportsAdministratorsService, AdminProfileRepository],
})
export class SportsAdministratorsModule {}
