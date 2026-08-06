import { IsString, IsUUID, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDepartmentDto {
    @ApiProperty({ description: 'ID of the associated faculty', example: 'uuid-faculty-123' })
    @IsUUID()
    @IsNotEmpty()
    facultyId: string;

    @ApiProperty({ description: 'Name of the department', example: 'Computer Science' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description: 'Unique code for the department', example: 'CSC' })
    @IsString()
    @MaxLength(50)
    @IsNotEmpty()
    code: string;

    @ApiPropertyOptional({ description: 'Description of the department' })
    @IsString()
    @IsOptional()
    description?: string;
}
