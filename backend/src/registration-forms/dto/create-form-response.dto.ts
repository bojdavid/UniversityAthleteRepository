import { IsUUID, IsString, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateFormResponseDto {
    @IsUUID()
    @IsNotEmpty()
    athleteProfileId: string;

    @IsUUID()
    @IsNotEmpty()
    formFieldId: string;

    @IsString()
    @IsOptional()
    value?: string;

    @IsString()
    @MaxLength(500)
    @IsOptional()
    @IsNotEmpty({ each: true })
    filePath?: string;
}
