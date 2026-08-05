export class DepartmentResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    facultyId: string;
    name: string;
    code: string;
    description: string | null;
}
