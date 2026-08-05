import { ApiProperty } from '@nestjs/swagger';

export class FacultyResponseDto {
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
}
