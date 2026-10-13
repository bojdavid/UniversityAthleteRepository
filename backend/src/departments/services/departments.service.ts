import { Injectable, NotFoundException } from '@nestjs/common';
import { DepartmentRepository } from '../repositories/department.repository';
import { DepartmentResponseDto } from '../dto/department-response.dto';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';

@Injectable()
export class DepartmentsService {
    constructor(private readonly departmentRepository: DepartmentRepository) {}

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<DepartmentResponseDto>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.departmentRepository.getRepository();
        const query = repo.createQueryBuilder('department')
            .leftJoinAndSelect('department.faculty', 'faculty')
            .where('department.deletedAt IS NULL');

        if (search) {
            query.andWhere('department.name ILIKE :search', { search: `%${search}%` });
        }

        const [items, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('department.name', 'ASC')
            .getManyAndCount();

        const data = items.map(this.mapToDto);

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<DepartmentResponseDto> {
        const repo = this.departmentRepository.getRepository();
        const department = await repo.findOne({ where: { id }, relations: { faculty: true } });
        if (!department) throw new NotFoundException('Department not found');
        return this.mapToDto(department);
    }

    async findByCode(code: string): Promise<DepartmentResponseDto> {
        const repo = this.departmentRepository.getRepository();
        const department = await repo.findOne({ where: { code }, relations: { faculty: true } });
        if (!department) throw new NotFoundException('Department not found');
        return this.mapToDto(department);
    }

    async findByFaculty(facultyId: string, paginationDto: PaginationDto): Promise<PaginatedResultDto<DepartmentResponseDto>> {
        // Reference list: return the whole faculty by default (capped by MAX_LIMIT)
        const { limit = 100, offset = 0 } = paginationDto;
        const repo = this.departmentRepository.getRepository();
        
        const [items, total] = await repo.findAndCount({
            where: { faculty: { id: facultyId } },
            relations: { faculty: true },
            skip: offset,
            take: limit,
            order: { name: 'ASC' },
        });

        const data = items.map(this.mapToDto);

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    private mapToDto(department: any): DepartmentResponseDto {
        return {
            id: department.id,
            name: department.name,
            code: department.code,
            description: department.description,
            isActive: department.isActive,
            faculty: department.faculty ? {
                id: department.faculty.id,
                name: department.faculty.name,
                code: department.faculty.code,
                description: department.faculty.description,
                isActive: department.faculty.isActive,
            } : undefined,
        };
    }
}
