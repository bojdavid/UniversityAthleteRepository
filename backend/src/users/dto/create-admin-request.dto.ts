import { IsNotEmpty, ValidateNested, IsString, MaxLength, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from './create-user.dto';

export class AdminProfileDetailsDto {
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
    otherName?: string;

    @IsString()
    @MaxLength(50)
    @IsOptional()
    phoneNumber?: string;

    @IsString()
    @MaxLength(500)
    @IsOptional()
    profilePhoto?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    staffId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    position: string;
}

export class CreateAdminRequestDto {
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateUserDto)
    user: CreateUserDto;

    @IsNotEmpty()
    @ValidateNested()
    @Type(() => AdminProfileDetailsDto)
    profile: AdminProfileDetailsDto;
}
