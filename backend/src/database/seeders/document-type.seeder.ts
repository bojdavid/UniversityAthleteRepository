import { DataSource } from 'typeorm';
import { DocumentType } from '../../documents/entities/document-type.entity';

export const seedDocumentTypes = async (dataSource: DataSource): Promise<void> => {
    const documentTypeRepository = dataSource.getRepository(DocumentType);

    const documentTypesData = [
        { name: 'Passport Photograph', description: 'Recent official passport size photograph', isActive: true },
        { name: 'Medical Report', description: 'Official medical fitness certificate', isActive: true },
        { name: 'Student ID Card', description: 'Valid university student identification card', isActive: true },
        { name: 'Admission Letter', description: 'Official university letter of admission', isActive: true },
        { name: 'Birth Certificate', description: 'Legal birth certificate or age declaration', isActive: true },
        { name: 'Department Clearance', description: 'Academic department clearance document', isActive: true },
        { name: 'Faculty Clearance', description: 'Faculty clearance document', isActive: true },
        { name: 'Waiver Form', description: 'Signed liability and participation waiver form', isActive: true },
    ];

    for (const data of documentTypesData) {
        const existing = await documentTypeRepository.findOneBy({ name: data.name });
        if (existing) {
            await documentTypeRepository.update(
                { id: existing.id },
                { description: data.description, isActive: data.isActive },
            );
        } else {
            await documentTypeRepository.save(documentTypeRepository.create(data));
        }
    }
};
