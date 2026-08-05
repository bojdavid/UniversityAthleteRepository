export class CoachSportResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    coachProfileId: string;
    sportId: string;
    assignedAt: string;
    removedAt: string | null;
    isPrimary: boolean;
    assignedById: string | null;
}
