export class SportResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    name: string;
    description: string | null;
    rules: string | null;
    isActive: boolean;
}
