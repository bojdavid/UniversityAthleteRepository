import { IsUUID, IsString, IsOptional, IsBoolean, IsDateString, IsEnum, MaxLength, IsNotEmpty } from 'class-validator';
import { RegistrationFormStatus } from '../../common/entities/base.entity';

export class CreateRegistrationFormDto {
    @IsUUID()
    @IsNotEmpty()
    coachProfileId: string;

    @IsUUID()
    @IsOptional()
    sportId?: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @IsBoolean()
    @IsOptional()
    isRequired?: boolean;

    @IsEnum(RegistrationFormStatus)
    @IsOptional()
    status?: RegistrationFormStatus;

    @IsDateString()
    @IsOptional()
    submissionDeadline?: string;

    @IsDateString()
    @IsOptional()
    publishedAt?: string;

    @IsDateString()
    @IsOptional()
    closedAt?: string;

    @IsUUID()
    @IsOptional()
    createdById?: string;

    @IsUUID()
    @IsOptional()
    updatedById?: string;
}
