import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CoachProfileRepository } from '../repositories/coach-profile.repository';
import { CoachSportRepository } from '../repositories/coach-sport.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { CreateCoachRequestDto } from '../dto/create-coach-request.dto';
import { UpdateCoachProfileDto } from '../dto/update-coach-profile.dto';
import { CreateCoachSportDto } from '../dto/create-coach-sport.dto';
import { UserRole, AccountStatus } from '../../common/entities/base.entity';
import * as bcrypt from 'bcrypt';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { CoachProfile } from '../entities/coach-profile.entity';

@Injectable()
export class CoachesService {
    constructor(
        private readonly coachProfileRepository: CoachProfileRepository,
        private readonly coachSportRepository: CoachSportRepository,
        private readonly userRepository: UserRepository,
        private readonly dataSource: DataSource,
    ) {}

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<CoachProfile>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.coachProfileRepository.getRepository();
        const query = repo.createQueryBuilder('coach')
            .leftJoinAndSelect('coach.user', 'user')
            .where('coach.deletedAt IS NULL');

        if (search) {
            query.andWhere(
                '(coach.staffId ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search)',
                { search: `%${search}%` }
            );
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('coach.createdAt', 'DESC')
            .getManyAndCount();

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async registerCoach(dto: CreateCoachRequestDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const userRepo = this.userRepository.getRepository(manager);
            const coachRepo = this.coachProfileRepository.getRepository(manager);

            const existingUser = await userRepo.findOne({ where: { email: dto.user.email } });
            if (existingUser) {
                throw new ConflictException('User with this email already exists');
            }

            const existingStaff = await coachRepo.findOne({ where: { staffId: dto.profile.staffId } });
            if (existingStaff) {
                throw new ConflictException('Coach with this staff ID already exists');
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(dto.user.passwordHash, salt);

            const user = userRepo.create({
                ...dto.user,
                passwordHash: hashedPassword,
                role: dto.user.role || UserRole.COACH,
                accountStatus: dto.user.accountStatus || AccountStatus.ACTIVE,
            });

            const savedUser = await userRepo.save(user);

            const coachProfile = coachRepo.create({
                ...dto.profile,
                user: savedUser,
                isActive: true,
            });

            await coachRepo.save(coachProfile);

            (savedUser as any).passwordHash = undefined;
            return savedUser;
        });
    }

    async updateCoachProfile(id: string, updateDto: UpdateCoachProfileDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            
            if (!profile) {
                throw new NotFoundException('Coach profile not found');
            }

            Object.assign(profile, updateDto);
            return coachRepo.save(profile);
        });
    }

    async assignCoachToSport(dto: CreateCoachSportDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachSportRepo = this.coachSportRepository.getRepository(manager);
            
            const existingAssignment = await coachSportRepo.findOne({
                where: { coachProfile: { id: dto.coachProfileId }, sport: { id: dto.sportId } } 
            });
            
            // Note: If assignment exists, we could check if it was removed. If removed, we could reactivate it.
            // But creating a new one is fine. Let's just create it.
            const assignment = coachSportRepo.create({
                ...dto,
                coachProfile: { id: dto.coachProfileId } as any,
                sport: { id: dto.sportId } as any,
            });
            return coachSportRepo.save(assignment);
        });
    }

    async removeCoachFromSport(coachProfileId: string, sportId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachSportRepo = this.coachSportRepository.getRepository(manager);
            
            const assignment = await coachSportRepo.findOne({
                where: { coachProfile: { id: coachProfileId }, sport: { id: sportId } }
            });
            
            if (!assignment) {
                throw new NotFoundException('Coach is not assigned to this sport');
            }

            assignment.removedAt = new Date();
            return coachSportRepo.save(assignment);
        });
    }

    async activateCoach(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Coach profile not found');
            
            profile.user.accountStatus = AccountStatus.ACTIVE;
            await userRepo.save(profile.user);
            
            return { message: 'Coach activated successfully' };
        });
    }

    async suspendCoach(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Coach profile not found');
            
            profile.user.accountStatus = AccountStatus.SUSPENDED;
            await userRepo.save(profile.user);
            
            return { message: 'Coach suspended successfully' };
        });
    }

    async softDeleteCoach(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const coachRepo = this.coachProfileRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            
            const profile = await coachRepo.findOne({ where: { id }, relations: { user: true } });
            if (!profile) throw new NotFoundException('Coach profile not found');
            
            await coachRepo.softDelete(id);
            if (profile.user) {
                await userRepo.softDelete(profile.user.id);
            }
            
            return { message: 'Coach deleted successfully' };
        });
    }
}
