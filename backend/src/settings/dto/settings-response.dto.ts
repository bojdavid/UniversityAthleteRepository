export class SettingsResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    key: string;
    value: string;
    description: string | null;
    isEncrypted: boolean;
    createdById: string | null;
    updatedById: string | null;
    version: number;
}
