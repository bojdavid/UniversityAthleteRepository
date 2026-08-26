import { IsUUID, IsString, IsBoolean, IsInt, IsOptional, MaxLength, IsNotEmpty, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { FormFieldTypeEnum } from '../entities/form-field.entity';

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

    @Transform(({ value }) => {
        if (typeof value === 'string') {
            const upper = value.toUpperCase();
            if (upper === 'TEXTAREA') return FormFieldTypeEnum.TEXT;
            return upper;
        }
        return value;
    })
    @IsEnum(FormFieldTypeEnum)
    @IsNotEmpty()
    fieldType: FormFieldTypeEnum;

    @IsBoolean()
    @IsOptional()
    isRequired?: boolean;

    @IsInt()
    @IsOptional()
    displayOrder?: number;

    @Transform(({ value }) => (value === '' ? undefined : value))
    @IsOptional()
    options?: Record<string, any>;

    @Transform(({ value }) => (value === '' ? undefined : value))
    @IsOptional()
    validationRules?: Record<string, any>;

    @Transform(({ value }) => (typeof value === 'string' && value.trim() === '' ? undefined : value))
    @IsString()
    @MaxLength(255)
    @IsOptional()
    placeholder?: string;

    @Transform(({ value }) => (typeof value === 'string' && value.trim() === '' ? undefined : value))
    @IsString()
    @IsOptional()
    helpText?: string;
}
