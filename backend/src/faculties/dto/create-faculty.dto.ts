import { IsString, IsOptional, IsBoolean, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateFacultyDto {
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @IsString()
    @MaxLength(50)
    @IsNotEmpty()
    code: string;

    @IsString()
    @IsOptional()
    description?: string;
}
