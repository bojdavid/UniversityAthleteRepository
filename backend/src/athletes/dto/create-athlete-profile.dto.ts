import { IsUUID, IsString, IsOptional, IsEnum, IsDateString, IsInt, MaxLength, IsNotEmpty } from 'class-validator';
import { Gender, VerificationStatus } from '../../common/entities/base.entity';

export class CreateAthleteProfileDto {
    @IsUUID()
    @IsOptional()
    userId?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    lastName: string;

    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    otherName?: string;

    @IsString()
    @MaxLength(50)
    @IsOptional()
    @IsNotEmpty({ each: true })
    phoneNumber?: string;

    @IsString()
    @MaxLength(500)
    @IsOptional()
    @IsNotEmpty({ each: true })
    profilePhoto?: string;

    @IsEnum(Gender)
    @IsOptional()
    gender?: Gender;

    @IsDateString()
    @IsOptional()
    dateOfBirth?: string;

    @IsString()
    @IsOptional()
    biography?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    matricNumber: string;

    @IsUUID()
    @IsOptional()
    facultyId?: string;

    @IsUUID()
    @IsOptional()
    departmentId?: string;

    @IsInt()
    @IsNotEmpty()
    yearOfEntry: number;

    @IsEnum(VerificationStatus)
    @IsOptional()
    verificationStatus?: VerificationStatus;

    @IsUUID()
    @IsOptional()
    verifiedById?: string;

    @IsDateString()
    @IsOptional()
    verifiedAt?: string;

    @IsString()
    @IsOptional()
    verificationNotes?: string;
}
