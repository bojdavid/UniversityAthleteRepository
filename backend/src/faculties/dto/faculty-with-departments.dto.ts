import { ApiProperty } from '@nestjs/swagger';
import { DepartmentResponseDto } from '../../departments/dto/department-response.dto';

export class DepartmentBasicDto {
    @ApiProperty({ description: 'Department ID' })
    id: string;

    @ApiProperty({ description: 'Department name' })
    name: string;

    @ApiProperty({ description: 'Department code' })
    code: string;
}

export class FacultyWithDepartmentsResponseDto {
    @ApiProperty({ description: 'Faculty ID' })
    id: string;

    @ApiProperty({ description: 'Faculty name' })
    name: string;

    @ApiProperty({ description: 'Faculty code' })
    code: string;

    @ApiProperty({ type: [DepartmentBasicDto], description: 'List of departments under this faculty' })
    departments: DepartmentBasicDto[];
}
