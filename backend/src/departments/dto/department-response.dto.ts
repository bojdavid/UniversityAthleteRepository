import { ApiProperty } from '@nestjs/swagger';
import { FacultyResponseDto } from '../../faculties/dto/faculty-response.dto';

export class DepartmentResponseDto {
    @ApiProperty()
    id: string;

    @ApiProperty()
    name: string;

    @ApiProperty()
    code: string;

    @ApiProperty()
    description?: string;

    @ApiProperty()
    isActive: boolean;

    @ApiProperty({ type: () => FacultyResponseDto })
    faculty?: FacultyResponseDto;
}
