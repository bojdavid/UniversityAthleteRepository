import { IsUUID, IsString, IsOptional, IsBoolean, IsDateString, IsEnum, MaxLength, IsNotEmpty } from 'class-validator';
import { RegistrationFormStatus } from '../../common/entities/base.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRegistrationFormDto {
    @ApiProperty({ description: 'ID of the coach creating the form', example: 'uuid-coach-123' })
    @IsUUID()
    @IsNotEmpty()
    coachProfileId: string;

    @ApiPropertyOptional({ description: 'Optional ID of the sport this form relates to', example: 'uuid-sport-456' })
    @IsUUID()
    @IsOptional()
    sportId?: string;

    @ApiProperty({ description: 'Title of the registration form', example: '2023 Football Trials' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    title: string;

    @ApiPropertyOptional({ description: 'Detailed description of the form', example: 'Please fill out all fields carefully.' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ description: 'Indicates if the form is currently active', example: true })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @ApiPropertyOptional({ description: 'Indicates if this form is required for all athletes', example: false })
    @IsBoolean()
    @IsOptional()
    isRequired?: boolean;

    @ApiPropertyOptional({ description: 'Status of the form', enum: RegistrationFormStatus, example: RegistrationFormStatus.DRAFT })
    @IsEnum(RegistrationFormStatus)
    @IsOptional()
    status?: RegistrationFormStatus;

    @ApiPropertyOptional({ description: 'Deadline for submission', example: '2023-12-31T23:59:59Z' })
    @IsDateString()
    @IsOptional()
    submissionDeadline?: string;

    @ApiPropertyOptional({ description: 'When the form was published', example: '2023-01-01T00:00:00Z' })
    @IsDateString()
    @IsOptional()
    publishedAt?: string;

    @ApiPropertyOptional({ description: 'When the form was closed', example: '2024-01-01T00:00:00Z' })
    @IsDateString()
    @IsOptional()
    closedAt?: string;

    @ApiPropertyOptional({ description: 'ID of the user who created the form' })
    @IsUUID()
    @IsOptional()
    createdById?: string;

    @ApiPropertyOptional({ description: 'ID of the user who last updated the form' })
    @IsUUID()
    @IsOptional()
    updatedById?: string;
}
