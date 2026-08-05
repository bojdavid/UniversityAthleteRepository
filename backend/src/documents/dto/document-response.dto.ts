import { ReviewStatus } from '../../common/entities/base.entity';

export class DocumentResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    athleteProfileId: string;
    documentTypeId: string;
    originalFileName: string;
    storedFileName: string;
    storageProvider: string;
    bucketName: string;
    objectKey: string;
    publicUrl: string;
    checksum: string | null;
    mimeType: string;
    fileExtension: string;
    fileSize: number;
    description: string | null;
    metadata: Record<string, any> | null;
    reviewStatus: ReviewStatus;
    reviewComments: string | null;
    verifiedById: string | null;
    verifiedAt: string | null;
    uploadedById: string | null;
    version: number;
}
