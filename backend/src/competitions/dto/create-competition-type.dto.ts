import { IsString, IsNotEmpty, IsOptional, IsBoolean, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompetitionTypeDto {
    @ApiProperty({ description: 'Name of the competition type', example: 'Nigerian University Games Association' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @ApiProperty({ description: 'Unique code/slug for the competition type', example: 'NUGA' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    code: string;

    @ApiPropertyOptional({ description: 'Description of the competition type' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ description: 'Whether the competition type is active', default: true })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
