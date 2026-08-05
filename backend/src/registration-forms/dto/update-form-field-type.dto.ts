import { PartialType } from '@nestjs/mapped-types';
import { CreateFormFieldTypeDto } from './create-form-field-type.dto';

export class UpdateFormFieldTypeDto extends PartialType(CreateFormFieldTypeDto) {}
