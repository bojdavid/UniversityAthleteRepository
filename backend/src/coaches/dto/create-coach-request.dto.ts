import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from '../../users/dto/create-user.dto';
import { CreateCoachProfileDto } from './create-coach-profile.dto';

export class CreateCoachRequestDto {
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateUserDto)
    user: CreateUserDto;

    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateCoachProfileDto)
    profile: CreateCoachProfileDto;
}
