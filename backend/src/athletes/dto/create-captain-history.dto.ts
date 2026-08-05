import { IsUUID, IsBoolean, IsDateString, IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class CreateCaptainHistoryDto {
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @IsUUID()
    @IsOptional()
    assignedById?: string;

    @IsDateString()
    @IsNotEmpty()
    startDate: string;

    @IsDateString()
    @IsOptional()
    endDate?: string;

    @IsBoolean()
    @IsOptional()
    isCurrent?: boolean;

    @IsString()
    @IsOptional()
    notes?: string;
}
