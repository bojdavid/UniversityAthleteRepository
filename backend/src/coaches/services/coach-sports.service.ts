import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CoachSportRepository } from '../repositories/coach-sport.repository';
import { CreateCoachSportDto } from '../dto/create-coach-sport.dto';

@Injectable()
export class CoachSportsService {
    constructor(
        private readonly coachSportRepository: CoachSportRepository,
        private readonly dataSource: DataSource,
    ) {}

    async assignCoachToSport(dto: CreateCoachSportDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachSportRepo = this.coachSportRepository.getRepository(manager);

            const existingAssignment = await coachSportRepo.findOne({
                where: { coachProfile: { id: dto.coachProfileId }, sport: { id: dto.sportId } },
                withDeleted: true,
            });

            const currentActiveCoach = await coachSportRepo.findOne({
                where: { sport: { id: dto.sportId }, isActive: true },
                relations: { coachProfile: true },
            });

            if (currentActiveCoach && currentActiveCoach.coachProfile.id !== dto.coachProfileId) {
                currentActiveCoach.isActive = false;
                currentActiveCoach.endDate = new Date();
                await coachSportRepo.save(currentActiveCoach);
            }

            if (existingAssignment) {
                existingAssignment.isActive = true;
                existingAssignment.deletedAt = null;
                existingAssignment.startDate = new Date();
                existingAssignment.endDate = null;
                return coachSportRepo.save(existingAssignment);
            }

            const assignment = coachSportRepo.create({
                ...dto,
                coachProfile: { id: dto.coachProfileId } as any,
                sport: { id: dto.sportId } as any,
                isActive: true,
                startDate: new Date(),
            });
            return coachSportRepo.save(assignment);
        });
    }

    async getSportCoachesHistory(sportId: string) {
        const repo = this.coachSportRepository.getRepository();
        const coaches = await repo.createQueryBuilder('cs')
            .leftJoinAndSelect('cs.coachProfile', 'coach')
            .where('cs.sport_id = :sportId', { sportId })
            .orderBy('cs.start_date', 'DESC')
            .getMany();

        return coaches.map((cs) => ({
            id: cs.id,
            coachId: cs.coachProfile.id,
            firstName: cs.coachProfile.firstName,
            lastName: cs.coachProfile.lastName,
            startDate: cs.startDate,
            endDate: cs.endDate,
            isActive: cs.isActive,
            isPrimary: cs.isPrimary,
        }));
    }

    async removeCoachFromSport(coachProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachSportRepo = this.coachSportRepository.getRepository(manager);

            const assignment = await coachSportRepo.findOne({
                where: { coachProfile: { id: coachProfileId }, sport: { id: sportId }, isActive: true },
            });

            if (!assignment) {
                throw new NotFoundException('Coach is not assigned or already removed from this sport');
            }

            assignment.endDate = new Date();
            assignment.isActive = false;
            return coachSportRepo.save(assignment);
        });
    }
}
