import { IsUUID, IsString, IsOptional, IsDateString, IsNotEmpty, IsInt, Min, Max, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompetitionDto {
    @ApiPropertyOptional({ description: 'ID of the athlete participating (optional for logged in athlete)', example: 'uuid-athlete-123' })
    @IsUUID()
    @IsOptional()
    athleteProfileId?: string;

    @ApiProperty({ description: 'ID of the sport for the competition', example: 'uuid-sport-456' })
    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @ApiPropertyOptional({ description: 'ID of the coach-managed competition criteria', example: 'uuid-criteria-789' })
    @IsUUID()
    @IsOptional()
    competitionCriteriaId?: string;

    @ApiPropertyOptional({ description: 'ID of the competition type', example: 'uuid-type-101' })
    @IsUUID()
    @IsOptional()
    competitionTypeId?: string;

    @ApiProperty({ description: 'Name of the competition', example: 'NUGA Games 2024 - 100m Sprint' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @ApiPropertyOptional({ description: 'Year of the event', example: 2024 })
    @IsInt()
    @Min(1900)
    @Max(2100)
    @IsOptional()
    year?: number;

    @ApiPropertyOptional({ description: 'Month of the event (1-12)', example: 4 })
    @IsInt()
    @Min(1)
    @Max(12)
    @IsOptional()
    month?: number;

    @ApiPropertyOptional({ description: 'Date of the event', example: '2024-04-20' })
    @IsDateString()
    @IsOptional()
    eventDate?: string;

    @ApiPropertyOptional({ description: 'Location of the competition', example: 'University Sports Complex, Jos' })
    @IsString()
    @MaxLength(255)
    @IsOptional()
    location?: string;

    @ApiPropertyOptional({ description: 'Position obtained', example: '1st Place' })
    @IsString()
    @MaxLength(100)
    @IsOptional()
    resultPosition?: string;

    @ApiPropertyOptional({ description: 'Score or Time recorded', example: '10.24s' })
    @IsString()
    @MaxLength(100)
    @IsOptional()
    resultTimeScore?: string;

    @ApiPropertyOptional({ description: 'Additional description of the performance or event', example: 'Finalist round in Men 100m' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ description: 'Competition level ID', example: 'uuid-level-789' })
    @IsUUID()
    @IsOptional()
    competitionLevelId?: string;

    @ApiPropertyOptional({ description: 'Competition category ID', example: 'uuid-category-101' })
    @IsUUID()
    @IsOptional()
    competitionCategoryId?: string;
}
