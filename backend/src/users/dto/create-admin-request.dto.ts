import { IsNotEmpty, ValidateNested, IsString, MaxLength, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AdminProfileDetailsDto {
    @ApiProperty({ description: 'First name', example: 'John' })
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    firstName: string;

    @ApiProperty({ description: 'Last name', example: 'Doe' })
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    lastName: string;

    @ApiPropertyOptional({ description: 'Other name or middle name', example: 'Smith' })
    @IsString()
    @MaxLength(100)
    @IsOptional()
    otherName?: string;

    @ApiPropertyOptional({ description: 'Phone number', example: '+2348012345678' })
    @IsString()
    @MaxLength(50)
    @IsOptional()
    phoneNumber?: string;

    @ApiPropertyOptional({ description: 'URL to profile photo', example: 'https://example.com/photo.jpg' })
    @IsString()
    @MaxLength(500)
    @IsOptional()
    profilePhoto?: string;

    @ApiProperty({ description: 'Staff ID', example: 'STAFF12345' })
    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    staffId: string;

    @ApiProperty({ description: 'Position in the organization', example: 'Director of Sports' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    position: string;
}

export class CreateAdminRequestDto {
    @ApiProperty({ description: 'User account details', type: () => CreateUserDto })
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateUserDto)
    user: CreateUserDto;

    @ApiProperty({ description: 'Admin profile details', type: () => AdminProfileDetailsDto })
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => AdminProfileDetailsDto)
    profile: AdminProfileDetailsDto;
}
