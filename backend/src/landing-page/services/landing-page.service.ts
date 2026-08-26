import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { AthleteProfile } from '../../athletes/entities/athlete-profile.entity';
import { Sport } from '../../sports/entities/sport.entity';
import { AthleteSportStatus, VerificationStatus } from '../../common/entities/base.entity';
import { LandingPageStatsDto } from '../dto/landing-page-stats.dto';

@Injectable()
export class LandingPageService {
    constructor(
        private readonly dataSource: DataSource,
    ) {}

    async getStats(): Promise<LandingPageStatsDto> {
        // 1. Total registered athletes (active and not deleted)
        const athletesCount = await this.dataSource
            .getRepository(AthleteProfile)
            .createQueryBuilder('athlete')
            .where('athlete.deletedAt IS NULL')
            .getCount();

        // 2. Verified athlete records
        const verifiedCount = await this.dataSource
            .getRepository(AthleteProfile)
            .createQueryBuilder('athlete')
            .where('athlete.deletedAt IS NULL')
            .andWhere('athlete.verificationStatus = :status', { status: VerificationStatus.APPROVED })
            .getCount();

        // Calculate verified percentage (default to 100% if no athletes yet or all verified)
        const totalAthletes = Number(athletesCount) || 0;
        const totalVerified = Number(verifiedCount) || 0;
        const verifiedPercentage = totalAthletes > 0
            ? Math.round((totalVerified / totalAthletes) * 100)
            : 100;

        // 3. Total active sports
        const sportsCount = await this.dataSource
            .getRepository(Sport)
            .createQueryBuilder('sport')
            .where('sport.isActive = :isActive', { isActive: true })
            .andWhere('sport.deletedAt IS NULL')
            .getCount();

        // 4. Sports breakdown with active athlete counts directly grouped in SQL
        const rawSportsStats = await this.dataSource
            .getRepository(Sport)
            .createQueryBuilder('sport')
            .leftJoin(
                'sport.athleteSports',
                'athleteSport',
                'athleteSport.status = :status',
                { status: AthleteSportStatus.ACTIVE }
            )
            .select('sport.name', 'name')
            .addSelect('COUNT(DISTINCT athleteSport.athlete_profile_id)', 'athleteCount')
            .where('sport.isActive = :isActive', { isActive: true })
            .andWhere('sport.deletedAt IS NULL')
            .groupBy('sport.id')
            .addGroupBy('sport.name')
            .orderBy('"athleteCount"', 'DESC')
            .addOrderBy('sport.name', 'ASC')
            .getRawMany();

        return {
            athletes: totalAthletes,
            verifiedRecords: totalVerified,
            verifiedPercentage: Math.min(100, Math.max(0, verifiedPercentage)),
            sports: Number(sportsCount) || 0,
            sportsStats: rawSportsStats.map((item) => ({
                name: item.name,
                athleteCount: Number(item.athleteCount) || 0,
            })),
        };
    }
}
