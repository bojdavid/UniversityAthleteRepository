import { IsUUID, IsString, IsOptional, IsBoolean, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateSettingsDto {
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    key: string;

    @IsString()
    @IsNotEmpty()
    value: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsBoolean()
    @IsOptional()
    isEncrypted?: boolean;

    @IsUUID()
    @IsOptional()
    createdById?: string;

    @IsUUID()
    @IsOptional()
    updatedById?: string;
}
