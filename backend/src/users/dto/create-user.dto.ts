import { IsUUID, IsString, IsEmail, IsOptional, IsEnum, IsBoolean, MaxLength, IsNotEmpty, Matches } from 'class-validator';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ description: 'The email address of the user', example: 'user@example.com' })
    @IsEmail()
    @MaxLength(255)
    @IsNotEmpty()
    email: string;

    @ApiProperty({ description: 'The password for the user (will be hashed)', example: 'SecureP@ss123' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
        message: 'password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    })
    passwordHash: string;

    @ApiProperty({ description: 'The role of the user', enum: UserRole, example: UserRole.ATHLETE })
    @IsEnum(UserRole)
    @IsNotEmpty()
    role: UserRole;

    @ApiPropertyOptional({ description: 'The account status of the user', enum: AccountStatus, example: AccountStatus.ACTIVE })
    @IsEnum(AccountStatus)
    @IsOptional()
    accountStatus?: AccountStatus;

    @ApiPropertyOptional({ description: 'Indicates if the user email is verified', example: true })
    @IsBoolean()
    @IsOptional()
    emailVerified?: boolean;

    @ApiPropertyOptional({ description: 'The ID of the athlete profile (if applicable)' })
    @IsUUID()
    @IsOptional()
    athleteProfileId?: string;

    @ApiPropertyOptional({ description: 'The ID of the coach profile (if applicable)' })
    @IsUUID()
    @IsOptional()
    coachProfileId?: string;

    @ApiPropertyOptional({ description: 'The ID of the admin profile (if applicable)' })
    @IsUUID()
    @IsOptional()
    adminProfileId?: string;
}
