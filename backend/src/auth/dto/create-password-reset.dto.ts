import { IsUUID, IsString, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';

export class CreatePasswordResetDto {
    @IsUUID()
    @IsNotEmpty()
    userId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    hashedToken: string;

    @IsOptional()
    expiresAt: string;
}
