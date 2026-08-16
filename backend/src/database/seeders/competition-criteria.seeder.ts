import { DataSource } from 'typeorm';
import { CompetitionCriteria } from '../../competitions/entities/competition-criteria.entity';
import { CompetitionType, CompetitionTypeCode } from '../../competitions/entities/competition-type.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { CompetitionLevel } from '../../sports/entities/competition-level.entity';
import { CompetitionCategory } from '../../sports/entities/competition-category.entity';

export const seedCompetitionCriteria = async (dataSource: DataSource): Promise<void> => {
    const criteriaRepo = dataSource.getRepository(CompetitionCriteria);
    const typeRepo = dataSource.getRepository(CompetitionType);
    const sportRepo = dataSource.getRepository(Sport);
    const levelRepo = dataSource.getRepository(CompetitionLevel);
    const categoryRepo = dataSource.getRepository(CompetitionCategory);

    const nugaType = await typeRepo.findOne({ where: { code: CompetitionTypeCode.NUGA } });
    const fisuType = await typeRepo.findOne({ where: { code: CompetitionTypeCode.FISU } });
    const interFacultyType = await typeRepo.findOne({ where: { code: CompetitionTypeCode.INTERFACULTY } });
    const interHallType = await typeRepo.findOne({ where: { code: CompetitionTypeCode.INTERHALL } });
    const waugType = await typeRepo.findOne({ where: { code: CompetitionTypeCode.WAUG } });
    const nationalsType = await typeRepo.findOne({ where: { code: CompetitionTypeCode.NATIONALS } });

    const sports = await sportRepo.find();
    if (!sports || sports.length === 0) return;

    const eliteLevel = await levelRepo.findOne({ where: { name: 'Elite' } });
    const varsityCat = await categoryRepo.findOne({ where: { name: 'Inter-University' } });
    const facultyCat = await categoryRepo.findOne({ where: { name: 'Inter-Faculty' } });
    const hallCat = await categoryRepo.findOne({ where: { name: 'Inter-Hall' } });

    const currentYear = new Date().getFullYear();

    const sampleCriteria = [
        {
            name: `27th NUGA Games ${currentYear}`,
            competitionType: nugaType,
            sport: sports[0],
            competitionLevel: eliteLevel,
            competitionCategory: varsityCat,
            year: currentYear,
            month: 4,
            location: 'University Sports Complex, Jos',
            description: 'National collegiate championship multi-sport games',
            isActive: true,
        },
        {
            name: `Inter-Faculty Games ${currentYear}`,
            competitionType: interFacultyType,
            sport: sports[0],
            competitionLevel: eliteLevel,
            competitionCategory: facultyCat,
            year: currentYear,
            month: 2,
            location: 'UI Main Bowl & Sports Complex',
            description: 'Annual inter-faculty championship across all varsity codes',
            isActive: true,
        },
        {
            name: `Inter-Hall Championship ${currentYear}`,
            competitionType: interHallType,
            sport: sports.length > 1 ? sports[1] : sports[0],
            competitionLevel: eliteLevel,
            competitionCategory: hallCat,
            year: currentYear,
            month: 3,
            location: 'Sub Pitch / Sports Pavilion',
            description: 'Intramural hall tournament',
            isActive: true,
        },
        {
            name: `WAUG Games ${currentYear - 1}`,
            competitionType: waugType,
            sport: sports[0],
            competitionLevel: eliteLevel,
            competitionCategory: varsityCat,
            year: currentYear - 1,
            month: 11,
            location: 'University of Lagos, Akoka',
            description: 'West African University Games',
            isActive: true,
        },
        {
            name: `National Sports Festival ${currentYear - 1}`,
            competitionType: nationalsType,
            sport: sports.length > 1 ? sports[1] : sports[0],
            competitionLevel: eliteLevel,
            competitionCategory: varsityCat,
            year: currentYear - 1,
            month: 12,
            location: 'Stephen Keshi Stadium, Asaba',
            description: 'National multi-sport biennial sports festival',
            isActive: true,
        },
    ];

    for (const item of sampleCriteria) {
        if (!item.competitionType || !item.sport) continue;
        const existing = await criteriaRepo.findOne({
            where: {
                name: item.name,
                sport: { id: item.sport.id },
                year: item.year,
            },
        });
        if (!existing) {
            await criteriaRepo.save(criteriaRepo.create(item as any));
        }
    }
};
