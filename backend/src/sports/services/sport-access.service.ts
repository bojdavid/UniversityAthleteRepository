import { Injectable, ForbiddenException } from '@nestjs/common';
import { UserRole } from '../../common/entities/base.entity';
import { CoachProfileRepository } from '../../coaches/repositories/coach-profile.repository';
import { AthleteProfileRepository } from '../../athletes/repositories/athlete-profile.repository';
import { CaptainHistoryRepository } from '../../athletes/repositories/captain-history.repository';

@Injectable()
export class SportAccessService {
    constructor(
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly athleteProfileRepository: AthleteProfileRepository,
        private readonly captainHistoryRepository: CaptainHistoryRepository,
    ) {}

    async getUserAssignedSportIds(user: any): Promise<string[]> {
        if (!user) return [];
        if (user.role === UserRole.SPORTS_ADMIN) return []; // Full access

        const sportIds: string[] = [];

        if (user.role === UserRole.COACH) {
            const coachProfile = await this.coachProfileRepository.findOne({ user: { id: user.id } } as any, [
                'coachSports',
                'coachSports.sport',
            ]);
            if (coachProfile?.coachSports) {
                coachProfile.coachSports
                    .filter((cs: any) => cs.isActive)
                    .forEach((cs: any) => {
                        if (cs.sport?.id) sportIds.push(cs.sport.id);
                    });
            }
        }

        if (user.isCaptain || user.role === UserRole.ATHLETE) {
            const athleteProfile = await this.athleteProfileRepository.findOne({ user: { id: user.id } } as any);
            if (athleteProfile) {
                const captainHistories = await this.captainHistoryRepository.getRepository().find({
                    where: { athleteProfile: { id: athleteProfile.id }, isCurrent: true },
                    relations: { sport: true },
                });
                captainHistories.forEach((ch: any) => {
                    if (ch.sport?.id) sportIds.push(ch.sport.id);
                });
            }
        }

        return sportIds;
    }

    async validateSportAccess(user: any, sportId: string): Promise<void> {
        if (user.role === UserRole.SPORTS_ADMIN) return;

        const assignedSports = await this.getUserAssignedSportIds(user);
        if (!assignedSports.includes(sportId)) {
            throw new ForbiddenException('You do not have permission to manage or review records for this sport');
        }
    }
}
