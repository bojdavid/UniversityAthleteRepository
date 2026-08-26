import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { DataSource, EntityManager, ILike } from 'typeorm';
import { SportRepository } from '../repositories/sport.repository';
import { CreateSportDto } from '../dto/create-sport.dto';
import { UpdateSportDto } from '../dto/update-sport.dto';
import { PaginationDto, PaginatedResultDto } from '../../common/utils/helpers.util';
import { Sport } from '../entities/sport.entity';

@Injectable()
export class SportsService {
    constructor(
        private readonly sportRepository: SportRepository,
        private readonly dataSource: DataSource,
    ) {}

    private generateSlug(name: string): string {
        return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    async findAll(paginationDto: PaginationDto): Promise<PaginatedResultDto<Sport>> {
        const { limit = 50, offset = 0, search } = paginationDto;
        const repo = this.sportRepository.getRepository();
        const query = repo.createQueryBuilder('sport')
            .where('sport.deletedAt IS NULL');

        if (search) {
            query.andWhere('sport.name ILIKE :search', { search: `%${search}%` });
        }

        const [data, total] = await query
            .skip(offset)
            .take(limit)
            .orderBy('sport.name', 'ASC')
            .getManyAndCount();

        return {
            data,
            meta: { total, limit, offset },
        };
    }

    async findById(id: string): Promise<Sport> {
        const repo = this.sportRepository.getRepository();
        const sport = await repo.findOne({ where: { id } });
        
        if (!sport) throw new NotFoundException('Sport not found');
        return sport;
    }

    async createSport(dto: CreateSportDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.sportRepository.getRepository(manager);
            const trimmedName = dto.name.trim();
            const slug = this.generateSlug(trimmedName);

            const existing = await repo.findOne({
                where: [{ name: ILike(trimmedName) }, { slug }],
                withDeleted: true,
            });

            if (existing) {
                if (existing.deletedAt) {
                    await repo.restore(existing.id);
                    Object.assign(existing, dto, { name: trimmedName, slug, isActive: true, deletedAt: null });
                    return repo.save(existing);
                }
                throw new ConflictException(`Sport "${existing.name}" already exists`);
            }

            const sport = repo.create({ ...dto, name: trimmedName, slug });
            return repo.save(sport);
        });
    }

    async updateSport(id: string, dto: UpdateSportDto) {
        return this.dataSource.transaction(async (manager: EntityManager) => {
            const repo = this.sportRepository.getRepository(manager);
            const sport = await repo.findOne({ where: { id } });
            if (!sport) throw new NotFoundException('Sport not found');
            
            if (dto.name && dto.name.trim() !== sport.name) {
                const trimmedName = dto.name.trim();
                const slug = this.generateSlug(trimmedName);
                const existing = await repo.findOne({
                    where: [{ name: ILike(trimmedName) }, { slug }],
                    withDeleted: true,
                });
                if (existing && existing.id !== id) {
                    throw new ConflictException(`Sport "${existing.name}" already exists`);
                }
                sport.slug = slug;
                sport.name = trimmedName;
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
