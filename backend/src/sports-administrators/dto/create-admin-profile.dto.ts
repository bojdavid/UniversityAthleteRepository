import { IsUUID, IsString, IsOptional, IsBoolean, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateAdminProfileDto {
    @IsUUID()
    @IsNotEmpty()
    userId: string;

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

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    staffId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    position: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
