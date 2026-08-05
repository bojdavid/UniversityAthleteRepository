import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CompetitionRepository } from '../repositories/competition.repository';
import { CreateCompetitionDto } from '../dto/create-competition.dto';
import { UpdateCompetitionDto } from '../dto/update-competition.dto';
import { ReviewStatus } from '../../common/entities/base.entity';
import { UserRepository } from '../../users/repositories/user.repository';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { Competition } from '../entities/competition.entity';

@Injectable()
export class CompetitionsService {
    constructor(
        private readonly competitionRepository: CompetitionRepository,
        private readonly userRepository: UserRepository,
        private readonly dataSource: DataSource,
    ) {}

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<Competition>> {
        const { limit = 10, offset = 0, search } = paginationDto;
        const repo = this.competitionRepository.getRepository();
        const query = repo.createQueryBuilder('competition')
            .leftJoinAndSelect('competition.athleteProfile', 'athleteProfile')
            .leftJoinAndSelect('competition.sport', 'sport')
            .where('competition.deletedAt IS NULL');

        if (search) {
            query.andWhere('competition.name ILIKE :search', { search: `%${search}%` });
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('competition.eventDate', 'DESC')
            .getManyAndCount();

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<Competition> {
        const repo = this.competitionRepository.getRepository();
        const comp = await repo.findOne({ 
            where: { id },
            relations: { athleteProfile: true, sport: true, competitionLevel: true, competitionCategory: true }
        });
        
        if (!comp) throw new NotFoundException('Competition not found');
        return comp;
    }

    async createCompetition(dto: CreateCompetitionDto, userId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.competitionRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const user = await userRepo.findOne({ where: { id: userId } });
            
            const comp = repo.create({
                ...dto,
                athleteProfile: { id: dto.athleteProfileId } as any,
                sport: { id: dto.sportId } as any,
                competitionLevel: dto.competitionLevelId ? { id: dto.competitionLevelId } as any : null,
                competitionCategory: dto.competitionCategoryId ? { id: dto.competitionCategoryId } as any : null,
                reviewStatus: ReviewStatus.PENDING,
                createdBy: user || null,
            });
            return repo.save(comp);
        });
    }

    async updateCompetition(id: string, dto: UpdateCompetitionDto, userId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.competitionRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const user = await userRepo.findOne({ where: { id: userId } });

            const comp = await repo.findOne({ where: { id } });
            if (!comp) throw new NotFoundException('Competition not found');
            
            if (dto.athleteProfileId) comp.athleteProfile = { id: dto.athleteProfileId } as any;
            if (dto.sportId) comp.sport = { id: dto.sportId } as any;
            if (dto.competitionLevelId !== undefined) comp.competitionLevel = dto.competitionLevelId ? { id: dto.competitionLevelId } as any : null;
            if (dto.competitionCategoryId !== undefined) comp.competitionCategory = dto.competitionCategoryId ? { id: dto.competitionCategoryId } as any : null;
            
            if (dto.name) comp.name = dto.name;
            if (dto.eventDate) comp.eventDate = new Date(dto.eventDate);
            if (dto.location) comp.location = dto.location;
            if (dto.resultPosition) comp.resultPosition = dto.resultPosition;
            if (dto.resultTimeScore) comp.resultTimeScore = dto.resultTimeScore;
            if (dto.description) comp.description = dto.description;
            
            comp.updatedBy = user || null;
            return repo.save(comp);
        });
    }

    async reviewCompetition(id: string, status: ReviewStatus, comments: string | null, reviewerUserId: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.competitionRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);

            const comp = await repo.findOne({ where: { id } });
            if (!comp) throw new NotFoundException('Competition not found');
            
            const reviewer = await userRepo.findOne({ where: { id: reviewerUserId } });
            
            comp.reviewStatus = status;
            comp.reviewComments = comments || null;
            comp.reviewedBy = reviewer || null;
            comp.reviewedAt = new Date();
            
            return repo.save(comp);
        });
    }

    async softDeleteCompetition(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.competitionRepository.getRepository(manager);
            const comp = await repo.findOne({ where: { id } });
            if (!comp) throw new NotFoundException('Competition not found');
            await repo.softDelete(id);
            return { message: 'Competition deleted' };
        });
    }
}
