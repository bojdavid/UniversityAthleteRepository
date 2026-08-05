import { RegistrationFormStatus } from '../../common/entities/base.entity';

export class RegistrationFormResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    coachProfileId: string;
    sportId: string | null;
    title: string;
    description: string | null;
    isActive: boolean;
    isRequired: boolean;
    status: RegistrationFormStatus;
    submissionDeadline: string | null;
    publishedAt: string | null;
    closedAt: string | null;
    createdById: string | null;
    updatedById: string | null;
    version: number;
}
