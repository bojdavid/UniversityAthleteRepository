import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateUserDto } from '../../users/dto/create-user.dto';
import { CreateCoachProfileDto } from './create-coach-profile.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCoachRequestDto {
    @ApiProperty({
        description: 'User account details',
        type: () => CreateUserDto,
        example: {
            email: 'jane.doe@university.edu.ng',
            passwordHash: 'SecureP@ss123',
            role: 'coach',
        },
    })
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateUserDto)
    user: CreateUserDto;

    @ApiProperty({
        description: 'Coach profile details',
        type: () => CreateCoachProfileDto,
        example: {
            firstName: 'Jane',
            lastName: 'Doe',
            staffId: 'STAFF/COACH/001',
            otherName: 'Mary',
            phoneNumber: '+2348098765432',
            gender: 'female',
            dateOfBirth: '1985-05-15',
            biography: 'Veteran basketball coach with over 15 years of experience.',
            office: 'Sports Complex Room 201',
        },
    })
    @IsNotEmpty()
    @ValidateNested()
    @Type(() => CreateCoachProfileDto)
    profile: CreateCoachProfileDto;
}
