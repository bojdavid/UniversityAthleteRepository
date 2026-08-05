import { IsUUID, IsString, IsBoolean, IsDateString, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateAthleteSportDto {
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @IsUUID()
    @IsNotEmpty()
    sportId: string;

    @IsBoolean()
    @IsOptional()
    isPrimary?: boolean;

    @IsDateString()
    @IsNotEmpty()
    joinedAt: string;

    @IsDateString()
    @IsOptional()
    leftAt?: string;

    @IsString()
    @MaxLength(50)
    @IsOptional()
    @IsNotEmpty({ each: true })
    jerseyNumber?: string;
}
