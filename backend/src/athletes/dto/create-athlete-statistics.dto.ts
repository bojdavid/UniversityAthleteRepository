import { IsUUID, IsInt, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateAthleteStatisticsDto {
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @IsInt()
    @IsOptional()
    competitionsCount?: number;

    @IsInt()
    @IsOptional()
    achievementsCount?: number;

    @IsInt()
    @IsOptional()
    goldMedals?: number;

    @IsInt()
    @IsOptional()
    silverMedals?: number;

    @IsInt()
    @IsOptional()
    bronzeMedals?: number;

    @IsInt()
    @IsOptional()
    championshipsWon?: number;

    @IsInt()
    @IsOptional()
    totalPoints?: number;

    @IsInt()
    @IsOptional()
    captaincyCount?: number;

    @IsOptional()
    firstCompetitionDate?: string;

    @IsOptional()
    lastCompetitionDate?: string;
}
