import { PartialType } from '@nestjs/mapped-types';
import { CreateAthleteStatisticsDto } from './create-athlete-statistics.dto';

export class UpdateAthleteStatisticsDto extends PartialType(CreateAthleteStatisticsDto) {}
