import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { AthleteSportRepository } from '../repositories/athlete-sport.repository';
import { SportRepository } from '../../sports/repositories/sport.repository';
import { AthleteSportStatus } from '../../common/entities/base.entity';

@Injectable()
export class AthleteSportsService {
    constructor(
        private readonly athleteSportRepository: AthleteSportRepository,
        private readonly sportRepository: SportRepository,
        private readonly dataSource: DataSource,
    ) {}

    async getSportAthletes(sportId: string) {
        const repo = this.athleteSportRepository.getRepository();
        const athletes = await repo.createQueryBuilder('as')
            .leftJoinAndSelect('as.athleteProfile', 'athlete')
            .leftJoinAndSelect('athlete.user', 'user')
            .leftJoinAndSelect('athlete.faculty', 'faculty')
            .leftJoinAndSelect('athlete.department', 'department')
            .where('as.sport_id = :sportId', { sportId })
            .andWhere("as.status IN ('active', 'graduated')")
            .getMany();

        return athletes.map((as) => ({
            id: as.athleteProfile.id,
            firstName: as.athleteProfile.firstName,
            lastName: as.athleteProfile.lastName,
            matricNumber: as.athleteProfile.matricNumber,
            profilePhoto: as.athleteProfile.user?.profileImageUrl || null,
            faculty: as.athleteProfile.faculty?.name || null,
            department: as.athleteProfile.department?.name || null,
            joinedAt: as.joinedAt,
            isPrimary: as.isPrimary,
            sportStatus: as.status,
            verificationStatus: as.athleteProfile.verificationStatus,
        }));
    }

    async joinSport(athleteProfileId: string, sportId: string, isPrimary: boolean = false) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteSportRepo = this.athleteSportRepository.getRepository(manager);
            const sportRepo = this.sportRepository.getRepository(manager);

            const sport = await sportRepo.findOne({ where: { id: sportId } });
            if (!sport) throw new NotFoundException('Sport not found');

            const existing = await athleteSportRepo.findOne({
                where: { athleteProfile: { id: athleteProfileId } as any, sport: { id: sportId } as any },
            });

            if (existing && existing.status === AthleteSportStatus.ACTIVE) {
                throw new ConflictException('Athlete is already active in this sport');
            }

            if (existing) {
                existing.status = AthleteSportStatus.ACTIVE;
                existing.leftAt = null;
                existing.joinedAt = new Date();
                return athleteSportRepo.save(existing);
            }

            const assignment = athleteSportRepo.create({
                athleteProfile: { id: athleteProfileId } as any,
                sport: { id: sportId } as any,
                isPrimary,
                status: AthleteSportStatus.ACTIVE,
                joinedAt: new Date(),
            });

            return athleteSportRepo.save(assignment);
        });
    }

    async leaveSport(athleteProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const athleteSportRepo = this.athleteSportRepository.getRepository(manager);

            const assignment = await athleteSportRepo.findOne({
                where: {
                    athleteProfile: { id: athleteProfileId } as any,
                    sport: { id: sportId } as any,
                    status: AthleteSportStatus.ACTIVE,
                },
            });

            if (!assignment) {
                throw new NotFoundException('Athlete is not actively in this sport');
            }

            assignment.status = AthleteSportStatus.LEFT;
            assignment.leftAt = new Date();

            return athleteSportRepo.save(assignment);
        });
    }
}
