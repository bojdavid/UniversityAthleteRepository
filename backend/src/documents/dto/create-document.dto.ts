import { IsUUID, IsString, IsOptional, IsEnum, IsInt, MaxLength, IsNotEmpty } from 'class-validator';
import { ReviewStatus } from '../../common/entities/base.entity';

export class CreateDocumentDto {
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @IsUUID()
    @IsNotEmpty()
    documentTypeId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    originalFileName: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    storedFileName: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    storageProvider: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    bucketName: string;

    @IsString()
    @MaxLength(500)
    @IsNotEmpty()
    objectKey: string;

    @IsString()
    @MaxLength(500)
    @IsNotEmpty()
    publicUrl: string;

    @IsString()
    @MaxLength(64)
    @IsOptional()
    @IsNotEmpty({ each: true })
    checksum?: string;

    @IsString()
    @MaxLength(100)
    @IsNotEmpty()
    mimeType: string;

    @IsString()
    @MaxLength(20)
    @IsNotEmpty()
    fileExtension: string;

    @IsInt()
    @IsNotEmpty()
    fileSize: number;

    @IsString()
    @IsOptional()
    description?: string;

    @IsOptional()
    metadata?: Record<string, any>;

    @IsEnum(ReviewStatus)
    @IsOptional()
    reviewStatus?: ReviewStatus;

    @IsString()
    @IsOptional()
    reviewComments?: string;

    @IsUUID()
    @IsOptional()
    verifiedById?: string;

    @IsOptional()
    verifiedAt?: string;

    @IsUUID()
    @IsOptional()
    uploadedById?: string;
}
