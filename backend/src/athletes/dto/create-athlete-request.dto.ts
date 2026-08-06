import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from '../../users/dto/create-user.dto';
import { CreateAthleteProfileDto } from './create-athlete-profile.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAthleteRequestDto {
    @ApiProperty({
        description: 'User account details',
        type: () => CreateUserDto,
        example: {
            email: 'john.athlete@university.edu.ng',
            passwordHash: 'SecureP@ss123',
            role: 'athlete',
        },
    })
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateUserDto)
    user: CreateUserDto;

    @ApiProperty({
        description: 'Athlete profile details',
        type: () => CreateAthleteProfileDto,
        example: {
            firstName: 'John',
            lastName: 'Athlete',
            matricNumber: 'STU/2021/001',
            yearOfEntry: 2021,
            gender: 'male',
            dateOfBirth: '2000-03-10',
            phoneNumber: '+2348012345678',
        },
    })
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateAthleteProfileDto)
    profile: CreateAthleteProfileDto;
}

