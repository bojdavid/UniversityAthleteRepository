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
}
