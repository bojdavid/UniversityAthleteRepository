import { IsUUID, IsString, IsOptional, IsDateString, IsEnum, MaxLength, IsNotEmpty } from 'class-validator';
import { ReviewStatus } from '../../common/entities/base.entity';

export class CreateAchievementDto {
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @IsUUID()
    @IsOptional()
    competitionId?: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    category?: string;

    @IsString()
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    issuer?: string;

    @IsDateString()
    @IsOptional()
    dateAwarded?: string;

    @IsUUID()
    @IsOptional()
    achievementTypeId?: string;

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
