import { IsUUID, IsString, IsBoolean, IsInt, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';
import { FormFieldTypeEnum } from '../../registration-forms/entities/form-field.entity';
import { IsEnum } from 'class-validator';

export class CreateFormFieldDto {
    @IsUUID()
    @IsOptional()
    id?: string;

    @IsUUID()
    @IsOptional()
    formId?: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    fieldName: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty()
    fieldLabel: string;

    @IsEnum(FormFieldTypeEnum)
    @IsNotEmpty()
    fieldType: FormFieldTypeEnum;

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
