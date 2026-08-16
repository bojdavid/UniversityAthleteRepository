import { PartialType } from '@nestjs/swagger';
import { CreateCompetitionCriteriaDto } from './create-competition-criteria.dto';

export class UpdateCompetitionCriteriaDto extends PartialType(CreateCompetitionCriteriaDto) {}
