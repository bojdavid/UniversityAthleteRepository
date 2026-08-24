import { Injectable, NotFoundException, ForbiddenException, BadRequestException, ConflictException } from '@nestjs/common';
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

    /**
     * Returns all current captains for the sport the coach manages.
     * Used by GET /coaches/:coachId/captains/sport/:sportId.
     */
    async getCurrentCaptains(coachUserId: string, sportId: string) {
        const coachRepo = this.coachProfileRepository.getRepository();
        const coachSportRepo = this.coachSportRepository.getRepository();

        const coach = await coachRepo.findOne({ where: { user: { id: coachUserId } } });
        if (!coach) throw new NotFoundException('Coach profile not found');

        const coachSport = await coachSportRepo.findOne({
            where: { coachProfile: { id: coach.id }, sport: { id: sportId } },
        });
        if (!coachSport) {
            throw new ForbiddenException('You are not assigned to this sport');
        }

        return this.captainHistoryRepository.findCurrentBySport(sportId);
    }

    /**
     * Assigns an athlete as captain for the given sport.
     * - Coach must be assigned to the sport.
     * - Athlete must not already be a current captain for this sport.
     * - Sport must have fewer than 2 current captains (400 if already at limit).
     */
    async assignCaptain(coachUserId: string, athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const captainRepo = this.captainHistoryRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const coachSportRepo = this.coachSportRepository.getRepository(manager);

            const coach = await coachRepo.findOne({ where: { user: { id: coachUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found for the given user');

            // Verify the coach is assigned to this sport
            const coachSport = await coachSportRepo.findOne({
                where: { coachProfile: { id: coach.id }, sport: { id: sportId } },
            });
            if (!coachSport) {
                throw new ForbiddenException('You can only assign a captain for a sport you are coaching');
            }

            // Prevent assigning the same athlete twice
            const alreadyCaptain = await captainRepo.findOne({
                where: {
                    athleteProfile: { id: athleteProfileId } as any,
                    sport: { id: sportId } as any,
                    isCurrent: true,
                },
            });
            if (alreadyCaptain) {
                throw new ConflictException('This athlete is already a current captain for this sport');
            }

            // Enforce maximum of 2 current captains per sport
            const currentCaptains = await captainRepo.find({
                where: { sport: { id: sportId } as any, isCurrent: true },
            });
            if (currentCaptains.length >= 2) {
                throw new BadRequestException(
                    'This sport already has 2 captains. Revoke one before assigning another.',
                );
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

    /**
     * Revokes captaincy from an athlete for the given sport.
     * Coach must be assigned to the sport.
     */
    async revokeCaptain(coachUserId: string, athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const captainRepo = this.captainHistoryRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const coachSportRepo = this.coachSportRepository.getRepository(manager);

            const coach = await coachRepo.findOne({ where: { user: { id: coachUserId } } });
            if (!coach) throw new NotFoundException('Coach profile not found');

            // Verify the coach is assigned to this sport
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
