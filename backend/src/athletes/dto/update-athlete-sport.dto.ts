import { PartialType } from '@nestjs/mapped-types';
import { CreateAthleteSportDto } from './create-athlete-sport.dto';

export class UpdateAthleteSportDto extends PartialType(CreateAthleteSportDto) {}
