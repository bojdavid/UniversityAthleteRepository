import { Gender, VerificationStatus } from '../../common/entities/base.entity';

export class AthleteProfileResponseDto {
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
    matricNumber: string;
    publicVerificationId: string;
    facultyId: string | null;
    departmentId: string | null;
    yearOfEntry: number;
    verificationStatus: VerificationStatus;
    verifiedById: string | null;
    verifiedAt: string | null;
    verificationNotes: string | null;
    athleteSports?: any[];
}
