import { IsUUID, IsString, IsBoolean, IsInt, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';
import { FormFieldType } from '../../registration-forms/entities/form-field-type.entity';

export class CreateFormFieldDto {
    @IsUUID()
    @IsNotEmpty()
    formId: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    fieldName: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    fieldLabel: string;

    @IsUUID()
    @IsNotEmpty()
    fieldType: string;

    @IsBoolean()
    @IsOptional()
    isRequired?: boolean;

    @IsInt()
    @IsOptional()
    displayOrder?: number;

    @IsOptional()
    options?: Record<string, any>;

    @IsOptional()
    validationRules?: Record<string, any>;

    @IsString()
    @MaxLength(255)
    @IsOptional()
    @IsNotEmpty({ each: true })
    placeholder?: string;

    @IsString()
    @IsOptional()
    helpText?: string;
}
