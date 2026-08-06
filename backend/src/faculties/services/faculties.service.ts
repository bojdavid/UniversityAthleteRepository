import { Injectable, NotFoundException } from '@nestjs/common';
import { FacultyRepository } from '../repositories/faculty.repository';
import { FacultyResponseDto } from '../dto/faculty-response.dto';
import { PaginationDto } from '../../common/utils/helpers.util';
import { PaginatedResultDto } from '../../common/utils/helpers.util';
import { FacultyWithDepartmentsResponseDto } from '../dto/faculty-with-departments.dto';

@Injectable()
export class FacultiesService {
    constructor(private readonly facultyRepository: FacultyRepository) {}

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<FacultyResponseDto>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.facultyRepository.getRepository();
        const query = repo.createQueryBuilder('faculty')
            .where('faculty.deletedAt IS NULL');

        if (search) {
            query.andWhere('faculty.name ILIKE :search', { search: `%${search}%` });
        }

        const [items, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('faculty.name', 'ASC')
            .getManyAndCount();

        const data = items.map(this.mapToDto);

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findAllWithDepartments(): Promise<FacultyWithDepartmentsResponseDto[]> {
        const repo = this.facultyRepository.getRepository();
        const query = repo.createQueryBuilder('faculty')
            .leftJoinAndSelect(
                'faculty.departments',
                'department',
                'department.deletedAt IS NULL'
            )
            .where('faculty.deletedAt IS NULL')
            .orderBy('faculty.name', 'ASC')
            .addOrderBy('department.name', 'ASC');

        const faculties = await query.getMany();

        return faculties.map(f => ({
            id: f.id,
            name: f.name,
            code: f.code,
            departments: f.departments?.map(d => ({
                id: d.id,
                name: d.name,
                code: d.code
            })) || []
        }));
    }

    async findById(id: string): Promise<FacultyResponseDto> {
        const repo = this.facultyRepository.getRepository();
        const faculty = await repo.findOne({ where: { id } });
        if (!faculty) throw new NotFoundException('Faculty not found');
        return this.mapToDto(faculty);
    }

    async findByCode(code: string): Promise<FacultyResponseDto> {
        const repo = this.facultyRepository.getRepository();
        const faculty = await repo.findOne({ where: { code } });
        if (!faculty) throw new NotFoundException('Faculty not found');
        return this.mapToDto(faculty);
    }

    private mapToDto(faculty: any): FacultyResponseDto {
        return {
            id: faculty.id,
            name: faculty.name,
            code: faculty.code,
            description: faculty.description,
            isActive: faculty.isActive,
        };
    }
}
