import { Injectable, ForbiddenException } from '@nestjs/common';
import { CompetitionRepository } from '../repositories/competition.repository';
import { AchievementRepository } from '../../achievements/repositories/achievement.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { SportAccessService } from '../../sports/services/sport-access.service';
import { UserRole, ReviewStatus } from '../../common/entities/base.entity';
import { Competition } from '../entities/competition.entity';

@Injectable()
export class CompetitionPerformanceService {
    constructor(
        private readonly competitionRepository: CompetitionRepository,
        private readonly achievementRepository: AchievementRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly sportAccessService: SportAccessService,
    ) {}

    async getAthletePerformance(athleteProfileId: string, requestUser?: any): Promise<any> {
        if (requestUser) {
            if (requestUser.role === UserRole.ATHLETE) {
                const athleteProfile = await this.athleteProfileRepository.findOne({ user: { id: requestUser.id } } as any);
                if (athleteProfile?.id !== athleteProfileId) {
                    throw new ForbiddenException('You can only view your own performance dashboard');
                }
            } else if (requestUser.role === UserRole.COACH || requestUser.isCaptain) {
                const athlete = await this.athleteProfileRepository.findById(athleteProfileId, ['athleteSports', 'athleteSports.sport']);
                const assignedSports = await this.sportAccessService.getUserAssignedSportIds(requestUser);
                const athleteSports = athlete?.athleteSports?.map((as) => as.sport?.id) || [];
                const hasSharedSport = athleteSports.some((sId) => sId && assignedSports.includes(sId));
                if (!hasSharedSport && requestUser.role !== UserRole.SPORTS_ADMIN) {
                    throw new ForbiddenException('This athlete is not in your assigned sport');
                }
            }
        }

        const competitions = await this.competitionRepository.findByAthleteProfile(athleteProfileId);
        const achievements = await this.achievementRepository.findByAthleteProfile(athleteProfileId);

        return this.calculatePerformanceMetrics(competitions, achievements);
    }

    async getPublicAthletePerformance(athleteProfileId: string): Promise<any> {
        const competitions = await this.competitionRepository.findByAthleteProfile(athleteProfileId, ReviewStatus.APPROVED);
        const achievements = await this.achievementRepository.findByAthleteProfile(athleteProfileId, ReviewStatus.APPROVED);

        return this.calculatePerformanceMetrics(competitions, achievements);
    }

    calculatePerformanceMetrics(competitions: Competition[], achievements: any[]): any {
        const approvedAchievements = achievements.filter((a) => a.reviewStatus === ReviewStatus.APPROVED);
        const goldCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'gold').length;
        const silverCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'silver').length;
        const bronzeCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'bronze').length;
        const participationCount = approvedAchievements.filter((a) => a.medalResult?.toLowerCase() === 'participated').length;
        const totalMedals = goldCount + silverCount + bronzeCount;
        const totalCompetitions = competitions.length;
        const podiumRate = totalCompetitions > 0 ? Math.round((totalMedals / totalCompetitions) * 100) : 0;

        // Group by Competition Type
        const byTypeMap = new Map<string, any>();
        competitions.forEach((comp) => {
            const typeName = comp.competitionType?.name || comp.competitionCriteria?.competitionType?.name || 'Other';
            const typeCode = comp.competitionType?.code || comp.competitionCriteria?.competitionType?.code || 'OTHER';
            if (!byTypeMap.has(typeCode)) {
                byTypeMap.set(typeCode, {
                    code: typeCode,
                    name: typeName,
                    count: 0,
                    gold: 0,
                    silver: 0,
                    bronze: 0,
                });
            }
            const item = byTypeMap.get(typeCode);
            item.count += 1;
        });

        approvedAchievements.forEach((ach) => {
            const typeCode = ach.competitionCriteria?.competitionType?.code || ach.competition?.competitionType?.code || 'OTHER';
            if (byTypeMap.has(typeCode)) {
                const item = byTypeMap.get(typeCode);
                if (ach.medalResult === 'gold') item.gold += 1;
                if (ach.medalResult === 'silver') item.silver += 1;
                if (ach.medalResult === 'bronze') item.bronze += 1;
            }
        });

        // Group by Sport
        const bySportMap = new Map<string, any>();
        competitions.forEach((comp) => {
            const sportId = comp.sport?.id || 'unknown';
            const sportName = comp.sport?.name || 'General';
            if (!bySportMap.has(sportId)) {
                bySportMap.set(sportId, {
                    id: sportId,
                    name: sportName,
                    count: 0,
                    gold: 0,
                    silver: 0,
                    bronze: 0,
                });
            }
            bySportMap.get(sportId).count += 1;
        });

        approvedAchievements.forEach((ach) => {
            const sportId = ach.sport?.id || ach.competition?.sport?.id || 'unknown';
            if (bySportMap.has(sportId)) {
                const item = bySportMap.get(sportId);
                if (ach.medalResult === 'gold') item.gold += 1;
                if (ach.medalResult === 'silver') item.silver += 1;
                if (ach.medalResult === 'bronze') item.bronze += 1;
            }
        });

        // Group by Year
        const byYearMap = new Map<number, any>();
        competitions.forEach((comp) => {
            const year = comp.year || (comp.eventDate ? new Date(comp.eventDate).getFullYear() : new Date().getFullYear());
            if (!byYearMap.has(year)) {
                byYearMap.set(year, {
                    year,
                    count: 0,
                    gold: 0,
                    silver: 0,
                    bronze: 0,
                });
            }
            byYearMap.get(year).count += 1;
        });

        approvedAchievements.forEach((ach) => {
            const year = ach.year || (ach.dateAwarded ? new Date(ach.dateAwarded).getFullYear() : new Date().getFullYear());
            if (byYearMap.has(year)) {
                const item = byYearMap.get(year);
                if (ach.medalResult === 'gold') item.gold += 1;
                if (ach.medalResult === 'silver') item.silver += 1;
                if (ach.medalResult === 'bronze') item.bronze += 1;
            }
        });

        return {
            summary: {
                totalCompetitions,
                totalAchievements: achievements.length,
                totalApprovedAchievements: approvedAchievements.length,
                totalMedals,
                goldCount,
                silverCount,
                bronzeCount,
                participationCount,
                podiumRate,
            },
            byCompetitionType: Array.from(byTypeMap.values()),
            bySport: Array.from(bySportMap.values()),
            byYear: Array.from(byYearMap.values()).sort((a, b) => b.year - a.year),
            competitions,
            achievements,
        };
    }
}
