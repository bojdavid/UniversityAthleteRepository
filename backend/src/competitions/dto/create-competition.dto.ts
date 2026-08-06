import { IsUUID, IsString, IsOptional, IsDateString, IsEnum, MaxLength, IsNotEmpty } from 'class-validator';
import { ReviewStatus } from '../../common/entities/base.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompetitionDto {
    @ApiProperty({ description: 'ID of the athlete participating', example: 'uuid-athlete-123' })
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @ApiProperty({ description: 'ID of the sport for the competition', example: 'uuid-sport-456' })
    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @ApiProperty({ description: 'Name of the competition', example: 'National Sports Festival' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @ApiPropertyOptional({ description: 'Date of the event', example: '2023-11-20' })
    @IsDateString()
    @IsOptional()
    eventDate?: string;

    @ApiPropertyOptional({ description: 'Location of the competition', example: 'Lagos National Stadium' })
    @IsString()
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    location?: string;

    @ApiPropertyOptional({ description: 'Position obtained', example: '1st Place' })
    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    resultPosition?: string;

    @ApiPropertyOptional({ description: 'Score or Time recorded', example: '9.58s' })
    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    resultTimeScore?: string;

    @ApiPropertyOptional({ description: 'Additional description of the competition', example: '100m sprint finals' })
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

    @ApiPropertyOptional({ description: 'Review status of the competition result', enum: ReviewStatus, example: ReviewStatus.PENDING })
    @IsEnum(ReviewStatus)
    @IsOptional()
    reviewStatus?: ReviewStatus;

    @ApiPropertyOptional({ description: 'ID of the reviewer' })
    @IsUUID()
    @IsOptional()
    reviewedById?: string;

    @ApiPropertyOptional({ description: 'Timestamp of the review', example: '2023-11-25T10:00:00Z' })
    @IsDateString()
    @IsOptional()
    reviewedAt?: string;

    @ApiPropertyOptional({ description: 'Comments from the reviewer', example: 'Verified from official records' })
    @IsString()
    @IsOptional()
    reviewComments?: string;

    @ApiPropertyOptional({ description: 'ID of the user who created the record' })
    @IsUUID()
    @IsOptional()
    createdById?: string;

    @ApiPropertyOptional({ description: 'ID of the user who last updated the record' })
    @IsUUID()
    @IsOptional()
    updatedById?: string;
}
