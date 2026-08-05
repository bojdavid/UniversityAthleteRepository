import { IsString, IsOptional, IsBoolean, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateSportDto {
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    rules?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
