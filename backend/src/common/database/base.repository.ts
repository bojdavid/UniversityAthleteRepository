import { Repository, FindOptionsWhere, FindManyOptions, FindOneOptions, DeepPartial, EntityManager, ObjectLiteral } from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

export interface PaginationOptions {
    page: number;
    limit: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}

export interface PaginatedResult<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export abstract class BaseRepository<T extends ObjectLiteral> {
    constructor(protected readonly repository: Repository<T>) {}

    /**
     * Create a new entity instance
     */
    async create(data: DeepPartial<T>): Promise<T> {
        const entity = this.repository.create(data);
        return this.repository.save(entity);
    }

    /**
     * Save an entity
     */
    async save(entity: DeepPartial<T>): Promise<T> {
        return this.repository.save(entity);
    }

    /**
     * Find entity by ID
     */
    async findById(id: string, relations?: string[]): Promise<T | null> {
        const options: FindOneOptions<T> = {
            where: { id } as unknown as FindOptionsWhere<T>,
        };
        
        if (relations && relations.length > 0) {
            options.relations = relations as any;
        }

        return this.repository.findOne(options);
    }

    /**
     * Find one entity by conditions
     */
    async findOne(where: FindOptionsWhere<T>, relations?: string[]): Promise<T | null> {
        const options: FindOneOptions<T> = { where };
        
        if (relations && relations.length > 0) {
            options.relations = relations as any;
        }

        return this.repository.findOne(options);
    }

    /**
     * Find all entities
     */
    async findAll(options?: FindManyOptions<T>): Promise<T[]> {
        return this.repository.find(options);
    }

    /**
     * Find entities with pagination
     */
    async findWithPagination(
        options: PaginationOptions,
        where?: FindOptionsWhere<T>,
        relations?: string[],
    ): Promise<PaginatedResult<T>> {
        const { page, limit, sortBy, sortOrder } = options;
        const skip = (page - 1) * limit;

        const findOptions: FindManyOptions<T> = {
            where,
            take: limit,
            skip,
        };

        if (relations && relations.length > 0) {
            findOptions.relations = relations as any;
        }

        if (sortBy) {
            findOptions.order = {
                [sortBy]: sortOrder || 'ASC',
            } as any;
        }

        const [items, total] = await this.repository.findAndCount(findOptions);

        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    /**
     * Update entity by ID
     */
    async update(id: string, data: QueryDeepPartialEntity<T>): Promise<boolean> {
        const result = await this.repository.update(id, data);
        return (result.affected || 0) > 0;
    }

    /**
     * Soft delete entity by ID
     */
    async softDelete(id: string): Promise<boolean> {
        const result = await this.repository.softDelete(id);
        return (result.affected || 0) > 0;
    }

    /**
     * Restore soft-deleted entity by ID
     */
    async restore(id: string): Promise<boolean> {
        const result = await this.repository.restore(id);
        return (result.affected || 0) > 0;
    }

    /**
     * Hard delete entity by ID
     */
    async delete(id: string): Promise<boolean> {
        const result = await this.repository.delete(id);
        return (result.affected || 0) > 0;
    }

    /**
     * Check if entity exists
     */
    async exists(where: FindOptionsWhere<T>): Promise<boolean> {
        const count = await this.repository.count({ where });
        return count > 0;
    }

    /**
     * Count entities
     */
    async count(where?: FindOptionsWhere<T>): Promise<number> {
        return this.repository.count({ where });
    }

    /**
     * Find and count entities
     */
    async findAndCount(options?: FindManyOptions<T>): Promise<[T[], number]> {
        return this.repository.findAndCount(options);
    }

    /**
     * Find entities including soft-deleted
     */
    async findIncludingDeleted(options?: FindManyOptions<T>): Promise<T[]> {
        return this.repository.find({
            ...options,
            withDeleted: true,
        });
    }

    /**
     * Get repository for transaction
     */
    getRepository(manager?: EntityManager): Repository<T> {
        return manager ? manager.getRepository(this.repository.target) : this.repository;
    }
}
