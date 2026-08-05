import { ReviewStatus } from '../../common/entities/base.entity';

export class CompetitionResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    athleteProfileId: string;
    sportId: string;
    name: string;
    eventDate: string | null;
    location: string | null;
    resultPosition: string | null;
    resultTimeScore: string | null;
    description: string | null;
    competitionLevelId: string | null;
    competitionCategoryId: string | null;
    reviewStatus: ReviewStatus;
    reviewedById: string | null;
    reviewedAt: string | null;
    reviewComments: string | null;
    createdById: string | null;
    updatedById: string | null;
    version: number;
}
