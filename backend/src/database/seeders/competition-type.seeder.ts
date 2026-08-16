import { DataSource } from 'typeorm';
import { CompetitionType, CompetitionTypeCode } from '../../competitions/entities/competition-type.entity';

export const seedCompetitionTypes = async (dataSource: DataSource): Promise<void> => {
    const repository = dataSource.getRepository(CompetitionType);

    const competitionTypes = [
        {
            name: 'Nigerian University Games Association',
            code: CompetitionTypeCode.NUGA,
            description: 'National multi-sport university games',
            isActive: true,
        },
        {
            name: 'International University Sports Federation',
            code: CompetitionTypeCode.FISU,
            description: 'World university championship and games',
            isActive: true,
        },
        {
            name: 'West African University Games',
            code: CompetitionTypeCode.WAUG,
            description: 'West African sub-regional university tournament',
            isActive: true,
        },
        {
            name: 'National Championships & Festivals',
            code: CompetitionTypeCode.NATIONALS,
            description: 'National senior and junior sports festivals and trials',
            isActive: true,
        },
        {
            name: 'Inter-Faculty Games',
            code: CompetitionTypeCode.INTERFACULTY,
            description: 'Intramural competition between university faculties',
            isActive: true,
        },
        {
            name: 'Inter-Hall Games',
            code: CompetitionTypeCode.INTERHALL,
            description: 'Intramural tournament between student halls of residence',
            isActive: true,
        },
        {
            name: 'Bilateral & Invitational Games',
            code: CompetitionTypeCode.BILATERALS,
            description: 'Friendlies, dual meets and invitational contests with other institutions',
            isActive: true,
        },
        {
            name: 'Other Tournaments',
            code: CompetitionTypeCode.OTHER,
            description: 'Other varsity fixtures, qualifiers, and specialized cups',
            isActive: true,
        },
    ];

    for (const item of competitionTypes) {
        const existing = await repository.findOne({ where: { code: item.code } });
        if (!existing) {
            await repository.save(repository.create(item));
        }
    }
};
