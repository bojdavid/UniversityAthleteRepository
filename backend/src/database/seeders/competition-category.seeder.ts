import { DataSource } from 'typeorm';
import { CompetitionCategory } from '../../sports/entities/competition-category.entity';

export const seedCompetitionCategories = async (dataSource: DataSource): Promise<void> => {
    const categoryRepository = dataSource.getRepository(CompetitionCategory);

    const categoriesData = [
        { name: 'Inter-Hall', description: 'Competitions between university student halls of residence', isActive: true },
        { name: 'Inter-Faculty', description: 'Competitions between university faculties', isActive: true },
        { name: 'Inter-University', description: 'Competitions between different universities (NUGA, etc.)', isActive: true },
        { name: 'National', description: 'National level sports tournaments', isActive: true },
        { name: 'International', description: 'International sports competitions (FASU, FISU, etc.)', isActive: true },
    ];

    for (const data of categoriesData) {
        const existing = await categoryRepository.findOneBy({ name: data.name });
        if (existing) {
            await categoryRepository.update(
                { id: existing.id },
                { description: data.description, isActive: data.isActive },
            );
        } else {
            await categoryRepository.save(categoryRepository.create(data));
        }
    }
};
