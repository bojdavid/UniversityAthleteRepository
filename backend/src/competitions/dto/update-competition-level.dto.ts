import { PartialType } from '@nestjs/mapped-types';
import { CreateCompetitionLevelDto } from './create-competition-level.dto';

export class UpdateCompetitionLevelDto extends PartialType(CreateCompetitionLevelDto) {}
