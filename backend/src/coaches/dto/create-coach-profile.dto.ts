import { IsUUID, IsString, IsOptional, IsBoolean, IsDateString, IsEnum, MaxLength, IsNotEmpty } from 'class-validator';
import { Gender } from '../../common/entities/base.entity';

export class CreateCoachProfileDto {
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
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    office?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    staffId: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
