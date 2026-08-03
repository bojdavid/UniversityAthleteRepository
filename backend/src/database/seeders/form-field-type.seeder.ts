import { DataSource } from 'typeorm';
import { FormFieldType } from '../../registration-forms/entities/form-field-type.entity';

export const seedFormFieldTypes = async (dataSource: DataSource): Promise<void> => {
    const fieldTypeRepository = dataSource.getRepository(FormFieldType);

    const fieldTypesData = [
        { name: 'Text', description: 'Single-line text input field', isActive: true },
        { name: 'Number', description: 'Numeric input field', isActive: true },
        { name: 'Email', description: 'Email address input field', isActive: true },
        { name: 'Date', description: 'Calendar date selection field', isActive: true },
        { name: 'Select', description: 'Single-option dropdown selection list', isActive: true },
        { name: 'MultiSelect', description: 'Multiple-option dropdown selection list', isActive: true },
        { name: 'Checkbox', description: 'Boolean checkbox input field', isActive: true },
        { name: 'Radio', description: 'Single-choice radio button group', isActive: true },
        { name: 'FileUpload', description: 'File attachment / document upload field', isActive: true },
        { name: 'TextArea', description: 'Multi-line text area input field', isActive: true },
    ];

    for (const data of fieldTypesData) {
        const existing = await fieldTypeRepository.findOneBy({ name: data.name });
        if (existing) {
            await fieldTypeRepository.update(
                { id: existing.id },
                { description: data.description, isActive: data.isActive },
            );
        } else {
            await fieldTypeRepository.save(fieldTypeRepository.create(data));
        }
    }
};
