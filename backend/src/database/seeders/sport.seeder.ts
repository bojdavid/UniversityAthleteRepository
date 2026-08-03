import { DataSource } from 'typeorm';
import { Sport } from '../../sports/entities/sport.entity';

export const seedSports = async (dataSource: DataSource): Promise<void> => {
    const sportRepository = dataSource.getRepository(Sport);

    const sportsData = [
        { name: 'Football', description: 'Association football / soccer', isActive: true },
        { name: 'Basketball', description: 'Basketball', isActive: true },
        { name: 'Volleyball', description: 'Volleyball', isActive: true },
        { name: 'Athletics', description: 'Track and field athletics', isActive: true },
        { name: 'Judo', description: 'Judo martial arts', isActive: true },
        { name: 'Taekwondo', description: 'Taekwondo martial arts', isActive: true },
        { name: 'Chess', description: 'Mind sport of chess', isActive: true },
        { name: 'Table Tennis', description: 'Table tennis / ping pong', isActive: true },
        { name: 'Lawn Tennis', description: 'Lawn tennis', isActive: true },
        { name: 'Badminton', description: 'Racket sport badminton', isActive: true },
        { name: 'Handball', description: 'Team handball', isActive: true },
        { name: 'Swimming', description: 'Aquatic swimming sports', isActive: true },
        { name: 'Scrabble', description: 'Word board game scrabble', isActive: true },
    ];

    for (const data of sportsData) {
        const existing = await sportRepository.findOneBy({ name: data.name });
        if (existing) {
            await sportRepository.update(
                { id: existing.id },
                { description: data.description, isActive: data.isActive },
            );
        } else {
            await sportRepository.save(sportRepository.create(data));
        }
    }
};
