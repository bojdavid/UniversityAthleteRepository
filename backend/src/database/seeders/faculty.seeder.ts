import { DataSource } from 'typeorm';
import { Faculty } from '../../faculties/entities/faculty.entity';

export const seedFaculties = async (dataSource: DataSource): Promise<void> => {
    const facultyRepository = dataSource.getRepository(Faculty);

    const facultiesData = [
        { name: 'Agriculture and Forestry', code: 'AGR', description: 'Faculty of Agriculture and Forestry' },
        { name: 'Arts', code: 'ART', description: 'Faculty of Arts' },
        { name: 'Basic Medical Sciences', code: 'BMS', description: 'Faculty of Basic Medical Sciences' },
        { name: 'Basic Clinical Sciences', code: 'BCS', description: 'Faculty of Basic Clinical Sciences (established June 2023)' },
        { name: 'Clinical Sciences', code: 'CLI', description: 'Faculty of Clinical Sciences' },
        { name: 'Computing', code: 'COM', description: 'Faculty of Computing (approved March 24, 2025)' },
        { name: 'Dentistry', code: 'DEN', description: 'Faculty of Dentistry' },
        { name: 'Economics and Management Studies', code: 'EMS', description: 'Faculty of Economics and Management Studies' },
        { name: 'Education', code: 'EDU', description: 'Faculty of Education' },
        { name: 'Environmental Design and Management', code: 'EDM', description: 'Faculty of Environmental Design and Management' },
        { name: 'Law', code: 'LAW', description: 'Faculty of Law' },
        { name: 'Pharmacy', code: 'PHA', description: 'Faculty of Pharmacy' },
        { name: 'Public Health', code: 'PUH', description: 'Faculty of Public Health' },
        { name: 'Renewable Natural Resources', code: 'RNR', description: 'Faculty of Renewable Natural Resources' },
        { name: 'Science', code: 'SCI', description: 'Faculty of Science' },
        { name: 'Social Sciences', code: 'SOC', description: 'Faculty of Social Sciences' },
        { name: 'Technology', code: 'TEC', description: 'Faculty of Technology' },
        { name: 'Veterinary Medicine', code: 'VET', description: 'Faculty of Veterinary Medicine' },
    ];

    for (const data of facultiesData) {
        const existing = await facultyRepository.findOneBy({ code: data.code });
        if (existing) {
            await facultyRepository.update({ id: existing.id }, { name: data.name, description: data.description });
        } else {
            await facultyRepository.save(facultyRepository.create(data));
        }
    }
};
