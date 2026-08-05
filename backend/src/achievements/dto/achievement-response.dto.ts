import { ReviewStatus } from '../../common/entities/base.entity';

export class AchievementResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    athleteProfileId: string;
    competitionId: string | null;
    title: string;
    description: string | null;
    category: string | null;
    issuer: string | null;
    dateAwarded: string | null;
    achievementTypeId: string | null;
    reviewStatus: ReviewStatus;
    reviewedById: string | null;
    reviewedAt: string | null;
    reviewComments: string | null;
    createdById: string | null;
    updatedById: string | null;
    version: number;
}
