export class FormFieldResponseDto {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;

    formId: string;
    fieldName: string;
    fieldLabel: string;
    fieldType: string;
    isRequired: boolean;
    displayOrder: number;
    options: Record<string, any> | null;
    validationRules: Record<string, any> | null;
    placeholder: string | null;
    helpText: string | null;
}
