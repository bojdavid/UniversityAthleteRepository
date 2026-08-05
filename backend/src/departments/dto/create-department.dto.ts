import { IsString, IsUUID, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateDepartmentDto {
    @IsUUID()
    @IsNotEmpty()
    facultyId: string;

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
