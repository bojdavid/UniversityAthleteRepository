import { UserRole, AccountStatus } from '../../common/entities/base.entity';

export class UserResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    email: string;
    role: UserRole;
    accountStatus: AccountStatus;
    emailVerified: boolean;

    athleteProfileId: string | null;
    coachProfileId: string | null;
    adminProfileId: string | null;
}
