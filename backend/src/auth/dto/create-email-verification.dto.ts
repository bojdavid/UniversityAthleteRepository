import { IsUUID, IsString, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateEmailVerificationDto {
    @IsUUID()
    @IsNotEmpty()
    userId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    token: string;

    @IsOptional()
    expiresAt: string;
}
