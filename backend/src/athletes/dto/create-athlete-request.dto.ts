import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from '../../users/dto/create-user.dto';
import { CreateAthleteProfileDto } from './create-athlete-profile.dto';

export class CreateAthleteRequestDto {
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateUserDto)
    user: CreateUserDto;

    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateAthleteProfileDto)
    profile: CreateAthleteProfileDto;
}
