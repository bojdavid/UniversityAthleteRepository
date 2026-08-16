import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CompetitionTypeRepository } from '../repositories/competition-type.repository';
import { CreateCompetitionTypeDto } from '../dto/create-competition-type.dto';
import { UpdateCompetitionTypeDto } from '../dto/update-competition-type.dto';
import { CompetitionType } from '../entities/competition-type.entity';

@Injectable()
export class CompetitionTypesService {
    constructor(
        private readonly competitionTypeRepository: CompetitionTypeRepository,
    ) {}

    async getCompetitionTypes(): Promise<CompetitionType[]> {
        return this.competitionTypeRepository.findAll({
            where: { isActive: true },
            order: { name: 'ASC' } as any,
        });
    }

    async getAllCompetitionTypes(): Promise<CompetitionType[]> {
        return this.competitionTypeRepository.findAll({
            order: { name: 'ASC' } as any,
        });
    }

    async createCompetitionType(dto: CreateCompetitionTypeDto): Promise<CompetitionType> {
        const repo = this.competitionTypeRepository.getRepository();
        const existing = await repo.findOne({ where: { code: dto.code.toUpperCase() } });
        if (existing) {
            throw new BadRequestException(`Competition type with code ${dto.code} already exists`);
        }
        const compType = repo.create({
            ...dto,
            code: dto.code.toUpperCase(),
        });
        return repo.save(compType);
    }

    async updateCompetitionType(id: string, dto: UpdateCompetitionTypeDto): Promise<CompetitionType> {
        const repo = this.competitionTypeRepository.getRepository();
        const compType = await repo.findOne({ where: { id } });
        if (!compType) throw new NotFoundException('Competition type not found');

        if (dto.code) {
            dto.code = dto.code.toUpperCase();
            const existing = await repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== id) {
                throw new BadRequestException(`Competition type with code ${dto.code} already exists`);
            }
        }

        Object.assign(compType, dto);
        return repo.save(compType);
    }
}
