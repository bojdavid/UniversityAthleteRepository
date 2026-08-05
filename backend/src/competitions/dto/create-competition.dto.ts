import { IsUUID, IsString, IsOptional, IsDateString, IsEnum, MaxLength, IsNotEmpty } from 'class-validator';
import { ReviewStatus } from '../../common/entities/base.entity';

export class CreateCompetitionDto {
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @IsDateString()
    @IsOptional()
    eventDate?: string;

    @IsString()
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    location?: string;

    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    resultPosition?: string;

    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    resultTimeScore?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsUUID()
    @IsOptional()
    competitionLevelId?: string;

    @IsUUID()
    @IsOptional()
    competitionCategoryId?: string;

    @IsEnum(ReviewStatus)
    @IsOptional()
    reviewStatus?: ReviewStatus;

    @IsUUID()
    @IsOptional()
    reviewedById?: string;

    @IsDateString()
    @IsOptional()
    reviewedAt?: string;

    @IsString()
    @IsOptional()
    reviewComments?: string;

    @IsUUID()
    @IsOptional()
    createdById?: string;

    @IsUUID()
    @IsOptional()
    updatedById?: string;
}
