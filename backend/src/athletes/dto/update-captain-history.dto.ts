import { PartialType } from '@nestjs/mapped-types';
import { CreateCaptainHistoryDto } from './create-captain-history.dto';

export class UpdateCaptainHistoryDto extends PartialType(CreateCaptainHistoryDto) {}
