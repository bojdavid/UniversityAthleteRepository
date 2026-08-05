import { PartialType } from '@nestjs/mapped-types';
import { CreateCoachSportDto } from './create-coach-sport.dto';

export class UpdateCoachSportDto extends PartialType(CreateCoachSportDto) {}
