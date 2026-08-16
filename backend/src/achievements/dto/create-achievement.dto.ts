import { IsUUID, IsString, IsOptional, IsDateString, IsEnum, MaxLength, IsNotEmpty, IsInt, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MedalResult } from '../entities/achievement.entity';

export class CreateAchievementDto {
    @ApiPropertyOptional({ description: 'Athlete profile ID (optional for authenticated athlete)', example: 'uuid-athlete-123' })
    @IsUUID()
    @IsOptional()
    athleteProfileId?: string;

    @ApiPropertyOptional({ description: 'ID of associated recorded competition participation', example: 'uuid-comp-456' })
    @IsUUID()
    @IsOptional()
    competitionId?: string;

    @ApiPropertyOptional({ description: 'ID of coach-managed competition criteria option', example: 'uuid-crit-789' })
    @IsUUID()
    @IsOptional()
    competitionCriteriaId?: string;

    @ApiPropertyOptional({ description: 'Sport ID related to this achievement', example: 'uuid-sport-101' })
    @IsUUID()
    @IsOptional()
    sportId?: string;

    @ApiProperty({ description: 'Title or honor name', example: 'Gold Medal - 100m Sprint Finals' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    title: string;

    @ApiPropertyOptional({ description: 'Result / Medal obtained', enum: MedalResult, example: MedalResult.GOLD })
    @IsEnum(MedalResult)
    @IsOptional()
    medalResult?: MedalResult;

    @ApiProperty({ description: 'Year the achievement was awarded', example: 2024 })
    @IsInt()
    @Min(1900)
    @Max(2100)
    year: number;

    @ApiPropertyOptional({ description: 'Month the achievement was awarded (1-12)', example: 4 })
    @IsInt()
    @Min(1)
    @Max(12)
    @IsOptional()
    month?: number;

    @ApiPropertyOptional({ description: 'Specific date awarded', example: '2024-04-20' })
    @IsDateString()
    @IsOptional()
    dateAwarded?: string;

    @ApiPropertyOptional({ description: 'Achievement Type ID (e.g. Gold Medal, MVP, Championship)', example: 'uuid-ach-type-101' })
    @IsUUID()
    @IsOptional()
    achievementTypeId?: string;

    @ApiPropertyOptional({ description: 'Issuing body or organization', example: 'NUGA Games Secretariat' })
    @IsString()
    @MaxLength(255)
    @IsOptional()
    issuer?: string;

    @ApiPropertyOptional({ description: 'Category or division', example: 'Track & Field' })
    @IsString()
    @MaxLength(100)
    @IsOptional()
    category?: string;

    @ApiPropertyOptional({ description: 'Detailed remarks or context of the achievement' })
    @IsString()
    @IsOptional()
    description?: string;
}
