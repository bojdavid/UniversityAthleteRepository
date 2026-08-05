import { IsUUID, IsString, IsOptional, MaxLength, IsInt, IsBoolean, IsNotEmpty } from 'class-validator';

export class CreateUserSessionDto {
    @IsUUID()
    @IsNotEmpty()
    userId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    refreshTokenHash: string;

    @IsString()
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    deviceName?: string;

    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    browser?: string;

    @IsString()
    @MaxLength(100)
    @IsOptional()
    @IsNotEmpty({ each: true })
    operatingSystem?: string;

    @IsString()
    @IsOptional()
    userAgent?: string;

    @IsString()
    @IsOptional()
    ipAddress?: string;

    @IsString()
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    location?: string;

    @IsOptional()
    lastActivity?: string;

    @IsOptional()
    expiresAt: string;

    @IsOptional()
    revokedAt?: string;

    @IsBoolean()
    @IsOptional()
    isCurrent?: boolean;
}
