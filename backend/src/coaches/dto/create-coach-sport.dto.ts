import { IsUUID, IsBoolean, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateCoachSportDto {
    @IsUUID()
    @IsNotEmpty()
    coachProfileId: string;

    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @IsBoolean()
    @IsOptional()
    isPrimary?: boolean;

    @IsUUID()
    @IsOptional()
    assignedById?: string;
}
