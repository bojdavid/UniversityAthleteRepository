import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsObject } from 'class-validator';

export class SubmitFormDto {
    @ApiProperty({ description: 'The JSON responses matching the form fields' })
    @IsNotEmpty()
    @IsObject()
    responses: Record<string, any>;
}
