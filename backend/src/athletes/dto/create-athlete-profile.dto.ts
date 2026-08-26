import { IsUUID, IsString, IsOptional, IsEnum, IsDateString, IsInt, MaxLength, IsNotEmpty, IsObject } from 'class-validator';
import { Transform } from 'class-transformer';
import { Gender, VerificationStatus } from '../../common/entities/base.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

const emptyToUndefined = ({ value }: { value: any }) =>
    typeof value === 'string' && value.trim() === '' ? undefined : value;

export class CreateAthleteProfileDto {
    @ApiPropertyOptional({ description: 'User ID if already existing', example: 'uuid-1234' })
    @Transform(emptyToUndefined)
    @IsUUID()
    @IsOptional()
    userId?: string;

    @ApiProperty({ description: 'First name', example: 'Jane' })
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    firstName: string;

    @ApiProperty({ description: 'Last name', example: 'Doe' })
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    lastName: string;

    @ApiPropertyOptional({ description: 'Other name', example: 'Mary' })
    @Transform(emptyToUndefined)
    @IsString()
    @MaxLength(100)
    @IsOptional()
    otherName?: string;

    @ApiPropertyOptional({ description: 'Phone number', example: '+2348098765432' })
    @Transform(emptyToUndefined)
    @IsString()
    @MaxLength(50)
    @IsOptional()
    phoneNumber?: string;

    @ApiPropertyOptional({ description: 'Social media handles (e.g., Twitter, Instagram)', example: { twitter: '@athlete', instagram: '@athlete' } })
    @IsObject()
    @IsOptional()
    socialHandles?: Record<string, string>;

    @ApiPropertyOptional({ description: 'Profile photo URL', example: 'https://example.com/photo.jpg' })
    @Transform(emptyToUndefined)
    @IsString()
    @MaxLength(500)
    @IsOptional()
    profilePhoto?: string;

    @ApiPropertyOptional({ description: 'Gender', enum: Gender, example: Gender.FEMALE })
    @Transform(emptyToUndefined)
    @IsEnum(Gender)
    @IsOptional()
    gender?: Gender;

    @ApiPropertyOptional({ description: 'Date of birth', example: '1998-05-15' })
    @Transform(emptyToUndefined)
    @IsDateString()
    @IsOptional()
    dateOfBirth?: string;

    @ApiPropertyOptional({ description: 'Short biography', example: 'Sprinter and long jump specialist.' })
    @Transform(emptyToUndefined)
    @IsString()
    @IsOptional()
    biography?: string;

    @ApiProperty({ description: 'Matriculation number', example: 'STU/2019/1234' })
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    matricNumber: string;

    @ApiPropertyOptional({ description: 'Faculty ID', example: 'uuid-faculty-123' })
    @Transform(emptyToUndefined)
    @IsUUID()
    @IsOptional()
    facultyId?: string;

    @ApiPropertyOptional({ description: 'Department ID', example: 'uuid-dept-456' })
    @Transform(emptyToUndefined)
    @IsUUID()
    @IsOptional()
    departmentId?: string;

    @ApiProperty({ description: 'Year of entry', example: 2019 })
    @IsInt()
    @IsNotEmpty()
    yearOfEntry: number;

    @ApiPropertyOptional({ description: 'Verification status', enum: VerificationStatus, example: VerificationStatus.PENDING })
    @Transform(emptyToUndefined)
    @IsEnum(VerificationStatus)
    @IsOptional()
    verificationStatus?: VerificationStatus;

    @ApiPropertyOptional({ description: 'ID of the admin who verified' })
    @Transform(emptyToUndefined)
    @IsUUID()
    @IsOptional()
    verifiedById?: string;

    @ApiPropertyOptional({ description: 'Verification timestamp', example: '2023-01-01T00:00:00Z' })
    @Transform(emptyToUndefined)
    @IsDateString()
    @IsOptional()
    verifiedAt?: string;

    @ApiPropertyOptional({ description: 'Notes added during verification', example: 'Documents are valid.' })
    @Transform(emptyToUndefined)
    @IsString()
    @IsOptional()
    verificationNotes?: string;

    @ApiPropertyOptional({ description: 'Array of sport IDs the athlete participates in', example: ['uuid-sport-1', 'uuid-sport-2'] })
    @IsUUID(undefined, { each: true })
    @IsOptional()
    sportIds?: string[];
}
