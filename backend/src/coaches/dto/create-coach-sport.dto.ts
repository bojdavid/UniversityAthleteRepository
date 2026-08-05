import { IsUUID, IsBoolean, IsDateString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateCoachSportDto {
    @IsUUID()
    @IsNotEmpty()
    coachProfileId: string;

    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @IsDateString()
    @IsNotEmpty()
    assignedAt: string;

    @IsDateString()
    @IsOptional()
    removedAt?: string;

    @IsBoolean()
    @IsOptional()
    isPrimary?: boolean;

    @IsUUID()
    @IsOptional()
    assignedById?: string;
}
