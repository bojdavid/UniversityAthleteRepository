import { IsUUID, IsString, IsNotEmpty, IsOptional, IsInt, Min, Max, IsDateString, IsBoolean, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompetitionCriteriaDto {
    @ApiProperty({ description: 'Name of the tournament/competition option', example: '27th NUGA Games Jos 2024' })
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    name: string;

    @ApiProperty({ description: 'Competition Type ID (NUGA, FISU, WAUG, etc.)', example: 'uuid-type-123' })
    @IsUUID()
    @IsNotEmpty()
    competitionTypeId: string;

    @ApiProperty({ description: 'Sport ID for this competition option', example: 'uuid-sport-456' })
    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @ApiPropertyOptional({ description: 'Competition Level ID (e.g. Elite, Advanced)', example: 'uuid-level-789' })
    @IsUUID()
    @IsOptional()
    competitionLevelId?: string;

    @ApiPropertyOptional({ description: 'Competition Category ID (e.g. Inter-University, Inter-Faculty)', example: 'uuid-cat-101' })
    @IsUUID()
    @IsOptional()
    competitionCategoryId?: string;

    @ApiProperty({ description: 'Year of the competition', example: 2024 })
    @IsInt()
    @Min(1900)
    @Max(2100)
    year: number;

    @ApiPropertyOptional({ description: 'Month of the competition (1-12)', example: 4 })
    @IsInt()
    @Min(1)
    @Max(12)
    @IsOptional()
    month?: number;

    @ApiPropertyOptional({ description: 'Start Date of tournament', example: '2024-04-15' })
    @IsDateString()
    @IsOptional()
    startDate?: string;

    @ApiPropertyOptional({ description: 'End Date of tournament', example: '2024-04-25' })
    @IsDateString()
    @IsOptional()
    endDate?: string;

    @ApiPropertyOptional({ description: 'Location of tournament', example: 'University Sports Complex, Jos' })
    @IsString()
    @IsOptional()
    @MaxLength(255)
    location?: string;

    @ApiPropertyOptional({ description: 'Description or notes for this competition option' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ description: 'Whether this criteria option is active for athletes to select', default: true })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
