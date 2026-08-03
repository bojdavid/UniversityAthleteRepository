import { DataSource } from 'typeorm';
import { AchievementType } from '../../achievements/entities/achievement-type.entity';

export const seedAchievementTypes = async (dataSource: DataSource): Promise<void> => {
    const achievementTypeRepository = dataSource.getRepository(AchievementType);

    const achievementTypesData = [
        { name: 'Gold Medal', description: 'First place gold medal award', isActive: true },
        { name: 'Silver Medal', description: 'Second place silver medal award', isActive: true },
        { name: 'Bronze Medal', description: 'Third place bronze medal award', isActive: true },
        { name: 'Participation', description: 'Certificate or recognition of participation', isActive: true },
        { name: 'Championship', description: 'Team or individual championship title', isActive: true },
        { name: 'MVP', description: 'Most Valuable Player award', isActive: true },
        { name: 'Best Athlete', description: 'Best athlete of the tournament award', isActive: true },
        { name: 'Coach Award', description: 'Special recognition by coach', isActive: true },
    ];

    for (const data of achievementTypesData) {
        const existing = await achievementTypeRepository.findOneBy({ name: data.name });
        if (existing) {
            await achievementTypeRepository.update(
                { id: existing.id },
                { description: data.description, isActive: data.isActive },
            );
        } else {
            await achievementTypeRepository.save(achievementTypeRepository.create(data));
        }
    }
};
