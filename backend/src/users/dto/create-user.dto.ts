import { IsUUID, IsString, IsEmail, IsOptional, IsEnum, IsBoolean, MaxLength, IsNotEmpty, Matches } from 'class-validator';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';

export class CreateUserDto {
    @IsEmail()
    @MaxLength(255)
    @IsNotEmpty()
    email: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
        message: 'password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    })
    passwordHash: string;

    @IsEnum(UserRole)
    @IsNotEmpty()
    role: UserRole;

    @IsEnum(AccountStatus)
    @IsOptional()
    accountStatus?: AccountStatus;

    @IsBoolean()
    @IsOptional()
    emailVerified?: boolean;

    @IsUUID()
    @IsOptional()
    athleteProfileId?: string;

    @IsUUID()
    @IsOptional()
    coachProfileId?: string;

    @IsUUID()
    @IsOptional()
    adminProfileId?: string;
}
