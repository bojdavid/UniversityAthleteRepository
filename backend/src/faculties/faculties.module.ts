import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Faculty } from './entities/faculty.entity';
import { FacultyRepository } from './repositories/faculty.repository';
import { FacultiesService } from './services/faculties.service';
import { FacultiesController } from './controllers/faculties.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Faculty])],
    controllers: [FacultiesController],
    providers: [FacultyRepository, FacultiesService],
    exports: [FacultyRepository, FacultiesService],
})
export class FacultiesModule {}
