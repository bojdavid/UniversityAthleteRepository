export class FormResponseResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    athleteProfileId: string;
    formFieldId: string;
    value: string | null;
    filePath: string | null;
}
