import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CaptainHistoryRepository } from '../../athletes/repositories/captain-history.repository';
import { CoachProfileRepository } from '../repositories/coach-profile.repository';
import { CoachSportRepository } from '../repositories/coach-sport.repository';

@Injectable()
export class CoachCaptainsService {
    constructor(
        private readonly captainHistoryRepository: CaptainHistoryRepository,
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly coachSportRepository: CoachSportRepository,
        private readonly dataSource: DataSource,
    ) {}

    async assignCaptain(coachUserId: string, athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const captainRepo = this.captainHistoryRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const coachSportRepo = this.coachSportRepository.getRepository(manager);

            const coach = await coachRepo.findOne({ where: { user: { id: coachUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found for the given user');

            // Verify the coach is actually assigned to this sport
            const coachSport = await coachSportRepo.findOne({
                where: { coachProfile: { id: coach.id }, sport: { id: sportId } },
            });

            if (!coachSport) {
                throw new ForbiddenException('You can only assign a captain for a sport you are coaching');
            }

            // Find current captain if exists and end their tenure
            const currentCaptain = await captainRepo.findOne({
                where: { sport: { id: sportId } as any, isCurrent: true },
            });

            if (currentCaptain) {
                currentCaptain.isCurrent = false;
                currentCaptain.endDate = new Date();
                await captainRepo.save(currentCaptain);
            }

            const newCaptain = captainRepo.create({
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
                assignedBy: coach,
                startDate: new Date(),
                isCurrent: true,
            });

            return captainRepo.save(newCaptain);
        });
    }

    async revokeCaptain(coachUserId: string, athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const captainRepo = this.captainHistoryRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const coachSportRepo = this.coachSportRepository.getRepository(manager);

            const coach = await coachRepo.findOne({ where: { user: { id: coachUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found');

            // Verify the coach is actually assigned to this sport
            const coachSport = await coachSportRepo.findOne({
                where: { coachProfile: { id: coach.id }, sport: { id: sportId } },
            });

            if (!coachSport) {
                throw new ForbiddenException('You can only revoke a captain for a sport you are coaching');
            }

            const currentCaptain = await captainRepo.findOne({
                where: {
                    athleteProfile: { id: athleteProfileId } as any,
                    sport: { id: sportId } as any,
                    isCurrent: true,
                },
            });

            if (!currentCaptain) {
                throw new NotFoundException('This athlete is not currently a captain for this sport');
            }

            currentCaptain.isCurrent = false;
            currentCaptain.endDate = new Date();

            return captainRepo.save(currentCaptain);
        });
    }
}
