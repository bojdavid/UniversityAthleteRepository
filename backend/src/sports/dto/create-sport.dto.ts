import { IsString, IsOptional, IsBoolean, MaxLength, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSportDto {
    @ApiProperty({ description: 'Name of the sport', example: 'Football' })
    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    name: string;

    @ApiPropertyOptional({ description: 'Description of the sport', example: '11-a-side outdoor sport' })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiPropertyOptional({ description: 'Rules or regulations for the sport' })
    @IsString()
    @IsOptional()
    rules?: string;

    @ApiPropertyOptional({ description: 'Indicates if the sport is active in the organization', example: true })
    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
