import { IsEnum, IsString, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ReviewStatus } from '../entities/base.entity';

export class ReviewSubmissionDto {
    @ApiProperty({ description: 'Review decision status', enum: ReviewStatus, example: ReviewStatus.APPROVED })
    @IsEnum(ReviewStatus)
    status: ReviewStatus;

    @ApiPropertyOptional({ description: 'Feedback or remarks for the review decision', example: 'Verified against official scoresheet.' })
    @IsString()
    @IsOptional()
    @MaxLength(1000)
    reviewComments?: string;
}
