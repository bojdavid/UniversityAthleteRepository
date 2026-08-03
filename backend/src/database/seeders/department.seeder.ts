import { DataSource } from 'typeorm';
import { Faculty } from '../../faculties/entities/faculty.entity';
import { Department } from '../../departments/entities/department.entity';

export const seedDepartments = async (dataSource: DataSource): Promise<void> => {
    const facultyRepository = dataSource.getRepository(Faculty);
    const departmentRepository = dataSource.getRepository(Department);

    const computingFaculty = await facultyRepository.findOneBy({ code: 'COM' });
    if (!computingFaculty) {
        throw new Error('Faculty with code "COM" (Computing) not found. Ensure Faculty seeder runs first.');
    }

    const departmentsData = [
        {
            faculty: computingFaculty,
            name: 'Computer Science and Artificial Intelligence',
            code: 'CSAI',
            description: 'Department of Computer Science and Artificial Intelligence',
        },
        {
            faculty: computingFaculty,
            name: 'Software Engineering',
            code: 'SWE',
            description: 'Department of Software Engineering',
        },
        {
            faculty: computingFaculty,
            name: 'Data Science',
            code: 'DSC',
            description: 'Department of Data Science',
        },
        {
            faculty: computingFaculty,
            name: 'Information and Communications Technology',
            code: 'ICT',
            description: 'Department of Information and Communications Technology',
        },
    ];

    for (const data of departmentsData) {
        const existing = await departmentRepository.findOne({
            where: {
                faculty: { id: computingFaculty.id },
                code: data.code,
            },
        });

        if (existing) {
            await departmentRepository.update(
                { id: existing.id },
                { name: data.name, description: data.description },
            );
        } else {
            await departmentRepository.save(departmentRepository.create(data));
        }
    }
};
