export class CompetitionCategoryResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    name: string;
    description: string | null;
    isActive: boolean;
}
