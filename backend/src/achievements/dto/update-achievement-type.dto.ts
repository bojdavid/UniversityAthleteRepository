import { PartialType } from '@nestjs/mapped-types';
import { CreateAchievementTypeDto } from './create-achievement-type.dto';

export class UpdateAchievementTypeDto extends PartialType(CreateAchievementTypeDto) {}
