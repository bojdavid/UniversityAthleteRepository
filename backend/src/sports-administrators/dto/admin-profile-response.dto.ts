export class AdminProfileResponseDto {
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
    staffId: string;
    position: string;
    isActive: boolean;
}
