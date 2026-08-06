import { Gender } from '../../common/entities/base.entity';

export class CoachProfileResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    userId: string;
    firstName: string;
    lastName: string;
    otherName: string | null;
    phoneNumber: string | null;
    profilePhoto: string | null;
    gender: Gender | null;
    dateOfBirth: string | null;
    biography: string | null;
    office: string | null;
    staffId: string;
    isActive: boolean;
    version: number;
    sport?: any;
}

// Stripped response for public (unauthenticated) access — no sensitive fields
export class PublicCoachProfileResponseDto {
    id: string;
    firstName: string;
    lastName: string;
    otherName: string | null;
    profilePhoto: string | null;
    gender: Gender | null;
    biography: string | null;
    office: string | null;
    staffId: string;
    isActive: boolean;
    sport?: any;
}
