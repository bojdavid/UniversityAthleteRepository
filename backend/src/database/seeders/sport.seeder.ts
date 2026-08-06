import { DataSource } from 'typeorm';
import { Sport } from '../../sports/entities/sport.entity';

export const seedSports = async (dataSource: DataSource): Promise<void> => {
    const sportRepository = dataSource.getRepository(Sport);

    const generateSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const sportsData = [
        { name: 'Athletics (Track & Field)', description: 'Track and field athletics', isActive: true },
        { name: 'Badminton', description: 'Racket sport badminton', isActive: true },
        { name: 'Basketball', description: 'Basketball', isActive: true },
        { name: 'Chess', description: 'Mind sport of chess', isActive: true },
        { name: 'Cricket', description: 'Bat-and-ball game cricket', isActive: true },
        { name: 'Handball', description: 'Team handball', isActive: true },
        { name: 'Hockey', description: 'Field hockey', isActive: true },
        { name: 'Judo', description: 'Judo martial arts', isActive: true },
        { name: 'Soccer (Football)', description: 'Association football / soccer', isActive: true },
        { name: 'Squash', description: 'Racket sport squash', isActive: true },
        { name: 'Swimming', description: 'Aquatic swimming sports', isActive: true },
        { name: 'Table Tennis', description: 'Table tennis / ping pong', isActive: true },
        { name: 'Taekwondo', description: 'Taekwondo martial arts', isActive: true },
        { name: 'Tennis', description: 'Lawn tennis', isActive: true },
        { name: 'Volleyball', description: 'Volleyball', isActive: true },
    ];

    for (const data of sportsData) {
        const slug = generateSlug(data.name);
        const existing = await sportRepository.findOneBy({ name: data.name });
        
        if (existing) {
            await sportRepository.update(
                { id: existing.id },
                { description: data.description, isActive: data.isActive, slug },
            );
        } else {
            await sportRepository.save(sportRepository.create({ ...data, slug }));
        }
    }
};
