import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { SportRepository } from '../repositories/sport.repository';
import { CreateSportDto } from '../dto/create-sport.dto';
import { UpdateSportDto } from '../dto/update-sport.dto';

@Injectable()
export class SportsService {
    constructor(
        private readonly sportRepository: SportRepository,
        private readonly dataSource: DataSource,
    ) {}

    async createSport(dto: CreateSportDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.sportRepository.getRepository(manager);
            const existing = await repo.findOne({ where: { name: dto.name } });
            if (existing) throw new ConflictException('Sport already exists');
            const sport = repo.create(dto);
            return repo.save(sport);
        });
    }

    async updateSport(id: string, dto: UpdateSportDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.sportRepository.getRepository(manager);
            const sport = await repo.findOne({ where: { id } });
            if (!sport) throw new NotFoundException('Sport not found');
            
            if (dto.name && dto.name !== sport.name) {
                const existing = await repo.findOne({ where: { name: dto.name } });
                if (existing) throw new ConflictException('Sport with this name already exists');
            }
            Object.assign(sport, dto);
            return repo.save(sport);
        });
    }

    async activateSport(id: string, isActive: boolean) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.sportRepository.getRepository(manager);
            const sport = await repo.findOne({ where: { id } });
            if (!sport) throw new NotFoundException('Sport not found');
            sport.isActive = isActive;
            return repo.save(sport);
        });
    }

    async softDeleteSport(id: string) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.sportRepository.getRepository(manager);
            const sport = await repo.findOne({ where: { id } });
            if (!sport) throw new NotFoundException('Sport not found');
            await repo.softDelete(id);
            return { message: 'Sport deleted' };
        });
    }
}
