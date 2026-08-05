import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Department } from './entities/department.entity';
import { DepartmentRepository } from './repositories/department.repository';
import { DepartmentsService } from './services/departments.service';

@Module({
    imports: [TypeOrmModule.forFeature([Department])],
    providers: [DepartmentRepository, DepartmentsService],
    exports: [DepartmentRepository, DepartmentsService],
})
export class DepartmentsModule {}
