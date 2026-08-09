import { IsUUID, IsString, IsOptional, IsBoolean, IsDateString, IsEnum, MaxLength, IsNotEmpty, IsObject } from 'class-validator';
import { Gender } from '../../common/entities/base.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCoachProfileDto {
    @ApiPropertyOptional({ description: 'User ID — set automatically by the system when registering via POST /coaches. Do not include this field.' })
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
    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    otherName?: string;

    @ApiPropertyOptional({ description: 'Phone number', example: '+2348098765432' })
    @IsString()
    @MaxLength(50)
    @IsOptional()
    @IsNotEmpty({ each: true })
    phoneNumber?: string;

    @ApiPropertyOptional({ description: 'Social media handles (e.g., Twitter, Instagram)', example: { twitter: '@coach', instagram: '@coach' } })
    @IsObject()
    @IsOptional()
    socialHandles?: Record<string, string>;

    @ApiPropertyOptional({ description: 'Profile photo URL', example: 'https://example.com/photo.jpg' })
    @IsString()
    @MaxLength(500)
    @IsOptional()
    @IsNotEmpty({ each: true })
    profilePhoto?: string;

    @ApiPropertyOptional({ description: 'Gender', enum: Gender, example: Gender.FEMALE })
    @IsEnum(Gender)
    @IsOptional()
    gender?: Gender;

    @ApiPropertyOptional({ description: 'Date of birth', example: '1985-05-15' })
    @IsDateString()
    @IsOptional()
    dateOfBirth?: string;

    @ApiPropertyOptional({ description: 'Short biography', example: 'Veteran basketball coach.' })
    @IsString()
    @IsOptional()
    biography?: string;

    @ApiPropertyOptional({ description: 'Office location or address', example: 'Sports Complex Room 201' })
    @IsString()
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    office?: string;

    @ApiProperty({ description: 'Staff ID', example: 'STAFF/COACH/123' })
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    staffId: string;

    @ApiPropertyOptional({ description: 'Indicates if the coach is currently active', example: true })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @ApiPropertyOptional({ description: 'The ID of the sport this coach is in charge of', example: 'uuid-sport-123' })
    @IsUUID()
    @IsOptional()
    sportId?: string;
}
