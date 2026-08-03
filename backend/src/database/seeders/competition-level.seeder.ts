import { DataSource } from 'typeorm';
import { CompetitionLevel } from '../../sports/entities/competition-level.entity';

export const seedCompetitionLevels = async (dataSource: DataSource): Promise<void> => {
    const levelRepository = dataSource.getRepository(CompetitionLevel);

    const levelsData = [
        { name: 'Beginner', description: 'Novice / beginner entry level', isActive: true },
        { name: 'Intermediate', description: 'Mid-level experienced competitors', isActive: true },
        { name: 'Advanced', description: 'Advanced competitive level', isActive: true },
        { name: 'Elite', description: 'Highest elite / varsity standard level', isActive: true },
    ];

    for (const data of levelsData) {
        const existing = await levelRepository.findOneBy({ name: data.name });
        if (existing) {
            await levelRepository.update(
                { id: existing.id },
                { description: data.description, isActive: data.isActive },
            );
        } else {
            await levelRepository.save(levelRepository.create(data));
        }
    }
};
