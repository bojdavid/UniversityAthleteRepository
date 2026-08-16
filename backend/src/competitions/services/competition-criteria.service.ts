import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CompetitionCriteriaRepository } from '../repositories/competition-criteria.repository';
import { UserRepository } from '../../users/repositories/user.repository';
import { SportAccessService } from '../../sports/services/sport-access.service';
import { CreateCompetitionCriteriaDto } from '../dto/create-competition-criteria.dto';
import { UpdateCompetitionCriteriaDto } from '../dto/update-competition-criteria.dto';
import { CompetitionCriteria } from '../entities/competition-criteria.entity';

@Injectable()
export class CompetitionCriteriaService {
    constructor(
        private readonly competitionCriteriaRepository: CompetitionCriteriaRepository,
        private readonly userRepository: UserRepository,
        private readonly sportAccessService: SportAccessService,
        private readonly dataSource: DataSource,
    ) {}

    async getCriteria(query: {
        sportId?: string;
        competitionTypeId?: string;
        year?: number;
        isActive?: boolean;
    }): Promise<CompetitionCriteria[]> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const qb = repo.createQueryBuilder('crit')
            .leftJoinAndSelect('crit.competitionType', 'competitionType')
            .leftJoinAndSelect('crit.sport', 'sport')
            .leftJoinAndSelect('crit.competitionLevel', 'competitionLevel')
            .leftJoinAndSelect('crit.competitionCategory', 'competitionCategory')
            .leftJoinAndSelect('crit.createdBy', 'createdBy')
            .where('crit.deletedAt IS NULL');

        if (query.sportId) {
            qb.andWhere('crit.sport_id = :sportId', { sportId: query.sportId });
        }
        if (query.competitionTypeId) {
            qb.andWhere('crit.competition_type_id = :competitionTypeId', { competitionTypeId: query.competitionTypeId });
        }
        if (query.year) {
            qb.andWhere('crit.year = :year', { year: query.year });
        }
        if (query.isActive !== undefined) {
            qb.andWhere('crit.isActive = :isActive', { isActive: query.isActive });
        }

        return qb.orderBy('crit.year', 'DESC')
            .addOrderBy('crit.month', 'DESC')
            .addOrderBy('crit.name', 'ASC')
            .getMany();
    }

    async getCriteriaById(id: string): Promise<CompetitionCriteria> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const crit = await repo.findOne({
            where: { id },
            relations: {
                competitionType: true,
                sport: true,
                competitionLevel: true,
                competitionCategory: true,
                createdBy: true,
            },
        });
        if (!crit) throw new NotFoundException('Competition criteria option not found');
        return crit;
    }

    async createCriteria(dto: CreateCompetitionCriteriaDto, user: any): Promise<CompetitionCriteria> {
        await this.sportAccessService.validateSportAccess(user, dto.sportId);

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const criteriaRepo = this.competitionCriteriaRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            const criteria = criteriaRepo.create({
                name: dto.name,
                year: dto.year,
                month: dto.month ?? null,
                startDate: dto.startDate ? new Date(dto.startDate) : null,
                endDate: dto.endDate ? new Date(dto.endDate) : null,
                location: dto.location ?? null,
                description: dto.description ?? null,
                isActive: dto.isActive !== undefined ? dto.isActive : true,
                competitionType: { id: dto.competitionTypeId } as any,
                sport: { id: dto.sportId } as any,
                competitionLevel: dto.competitionLevelId ? ({ id: dto.competitionLevelId } as any) : null,
                competitionCategory: dto.competitionCategoryId ? ({ id: dto.competitionCategoryId } as any) : null,
                createdBy: currentUser || null,
            });

            return criteriaRepo.save(criteria);
        });
    }

    async updateCriteria(id: string, dto: UpdateCompetitionCriteriaDto, user: any): Promise<CompetitionCriteria> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const crit = await repo.findOne({ where: { id }, relations: { sport: true } });
        if (!crit) throw new NotFoundException('Competition criteria not found');

        await this.sportAccessService.validateSportAccess(user, crit.sport?.id || dto.sportId || '');

        return this.dataSource.transaction(async (manager: EntityManager) => {
            const criteriaRepo = this.competitionCriteriaRepository.getRepository(manager);
            const userRepo = this.userRepository.getRepository(manager);
            const currentUser = await userRepo.findOne({ where: { id: user.id } });

            if (dto.name) crit.name = dto.name;
            if (dto.competitionTypeId) crit.competitionType = { id: dto.competitionTypeId } as any;
            if (dto.sportId) crit.sport = { id: dto.sportId } as any;
            if (dto.competitionLevelId !== undefined) {
                crit.competitionLevel = dto.competitionLevelId ? ({ id: dto.competitionLevelId } as any) : null;
            }
            if (dto.competitionCategoryId !== undefined) {
                crit.competitionCategory = dto.competitionCategoryId ? ({ id: dto.competitionCategoryId } as any) : null;
            }
            if (dto.year) crit.year = dto.year;
            if (dto.month !== undefined) crit.month = dto.month ?? null;
            if (dto.startDate !== undefined) crit.startDate = dto.startDate ? new Date(dto.startDate) : null;
            if (dto.endDate !== undefined) crit.endDate = dto.endDate ? new Date(dto.endDate) : null;
            if (dto.location !== undefined) crit.location = dto.location ?? null;
            if (dto.description !== undefined) crit.description = dto.description ?? null;
            if (dto.isActive !== undefined) crit.isActive = dto.isActive;

            crit.updatedBy = currentUser || null;
            return criteriaRepo.save(crit);
        });
    }

    async deleteCriteria(id: string, user: any): Promise<{ message: string }> {
        const repo = this.competitionCriteriaRepository.getRepository();
        const crit = await repo.findOne({ where: { id }, relations: { sport: true } });
        if (!crit) throw new NotFoundException('Competition criteria not found');

        await this.sportAccessService.validateSportAccess(user, crit.sport?.id || '');
        await repo.softDelete(id);
        return { message: 'Competition criteria removed' };
    }
}
