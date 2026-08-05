import { IsString, IsOptional, IsBoolean, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateAchievementTypeDto {
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
