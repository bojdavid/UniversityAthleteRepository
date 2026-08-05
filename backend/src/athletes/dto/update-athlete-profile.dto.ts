import { PartialType } from '@nestjs/mapped-types';
import { CreateAthleteProfileDto } from './create-athlete-profile.dto';

export class UpdateAthleteProfileDto extends PartialType(CreateAthleteProfileDto) {}
