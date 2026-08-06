import { PartialType } from '@nestjs/swagger';
import { CreateRegistrationFormDto } from './create-registration-form.dto';

export class UpdateRegistrationFormDto extends PartialType(CreateRegistrationFormDto) {}
