import { IsString, IsOptional, IsBoolean, MaxLength, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateFacultyDto {
    @ApiProperty({ description: 'Name of the faculty', example: 'Faculty of Science' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @ApiProperty({ description: 'Unique code for the faculty', example: 'FSC' })
    @IsString()
    @MaxLength(50)
    @IsNotEmpty()
    code: string;

    @ApiPropertyOptional({ description: 'Description of the faculty' })
    @IsString()
    @IsOptional()
    description?: string;
}
