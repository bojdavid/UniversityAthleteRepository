import { IsUUID, IsString, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateAuditLogDto {
    @IsUUID()
    @IsOptional()
    performedById?: string;

    @IsString()
    @MaxLength(50)
    @IsNotEmpty()
    action: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    entityName: string;

    @IsUUID()
    @IsNotEmpty()
    entityId: string;

    @IsOptional()
    oldValues?: Record<string, any>;

    @IsOptional()
    newValues?: Record<string, any>;

    @IsString()
    @IsOptional()
    ipAddress?: string;

    @IsString()
    @IsOptional()
    userAgent?: string;

    @IsString()
    @MaxLength(10)
    @IsOptional()
    requestMethod?: string;

    @IsString()
    @MaxLength(500)
    @IsOptional()
    requestUrl?: string;
}
