import { PartialType } from '@nestjs/swagger';
import { CreateAthleteProfileDto } from './create-athlete-profile.dto';

export class UpdateAthleteProfileDto extends PartialType(CreateAthleteProfileDto) {}
