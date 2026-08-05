import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseRepository } from '../../common/database/base.repository';
import { Settings } from '../entities/settings.entity';

@Injectable()
export class SettingsRepository extends BaseRepository<Settings> {
    constructor(
        @InjectRepository(Settings)
        repository: Repository<Settings>,
    ) {
        super(repository);
    }

    /**
     * Find setting by key
     */
    async findByKey(key: string, relations?: string[]): Promise<Settings | null> {
        return this.findOne({ key } as any, relations);
    }

    /**
     * Get setting value by key
     */
    async getValue(key: string): Promise<string | null> {
        const setting = await this.findByKey(key);
        return setting?.value || null;
    }

    /**
     * Find encrypted settings
     */
    async findEncrypted(relations?: string[]): Promise<Settings[]> {
        return this.findAll({
            where: { isEncrypted: true },
            relations: relations as any,
            order: { key: 'ASC' } as any,
        });
    }

    /**
     * Find unencrypted settings
     */
    async findUnencrypted(relations?: string[]): Promise<Settings[]> {
        return this.findAll({
            where: { isEncrypted: false },
            relations: relations as any,
            order: { key: 'ASC' } as any,
        });
    }

    /**
     * Search settings by key
     */
    async search(searchTerm: string, limit: number = 20): Promise<Settings[]> {
        const pattern = `%${searchTerm.toLowerCase()}%`;
        
        return this.repository
            .createQueryBuilder('settings')
            .where('LOWER(settings.key) LIKE :pattern', { pattern })
            .orWhere('LOWER(settings.description) LIKE :pattern', { pattern })
            .limit(limit)
            .orderBy('settings.key', 'ASC')
            .getMany();
    }

    /**
     * Check if setting key exists
     */
    async existsByKey(key: string): Promise<boolean> {
        return this.exists({ key } as any);
    }

    /**
     * Update setting value
     */
    async updateValue(key: string, value: string): Promise<boolean> {
        const result = await this.repository
            .createQueryBuilder()
            .update()
            .set({ value })
            .where('key = :key', { key })
            .execute();

        return (result.affected || 0) > 0;
    }

    /**
     * Create or update setting
     */
    async upsert(key: string, value: string, description?: string, isEncrypted: boolean = false): Promise<Settings> {
        const existing = await this.findByKey(key);
        
        if (existing) {
            await this.repository.update(existing.id, {
                value,
                description,
                isEncrypted,
            } as any);
            const updated = await this.findById(existing.id);
            if (!updated) throw new Error('Failed to find setting after update');
            return updated;
        }

        return this.create({
            key,
            value,
            description,
            isEncrypted,
        });
    }

    /**
     * Find all settings ordered by key
     */
    async findAllOrdered(relations?: string[]): Promise<Settings[]> {
        return this.findAll({
            relations: relations as any,
            order: { key: 'ASC' } as any,
        });
    }

    /**
     * Find settings created by user
     */
    async findByCreator(creatorId: string, relations?: string[]): Promise<Settings[]> {
        return this.findAll({
            where: { createdBy: { id: creatorId } } as any,
            relations: relations as any,
            order: { key: 'ASC' } as any,
        });
    }

    /**
     * Find settings updated by user
     */
    async findByUpdater(updaterId: string, relations?: string[]): Promise<Settings[]> {
        return this.findAll({
            where: { updatedBy: { id: updaterId } } as any,
            relations: relations as any,
            order: { updatedAt: 'DESC' } as any,
        });
    }

    /**
     * Get multiple settings by keys
     */
    async getByKeys(keys: string[]): Promise<Record<string, string>> {
        const settings = await this.repository
            .createQueryBuilder('settings')
            .where('settings.key IN (:...keys)', { keys })
            .getMany();

        const result: Record<string, string> = {};
        settings.forEach(setting => {
            result[setting.key] = setting.value;
        });

        return result;
    }

    /**
     * Count encrypted settings
     */
    async countEncrypted(): Promise<number> {
        return this.count({ isEncrypted: true });
    }
}
