import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { APP_CONSTANTS } from '../constants/app.constants';

/**
 * NOTE: The global ValidationPipe runs with `whitelist: true`, which strips any
 * property that has no class-validator decorator. Every field here MUST keep its
 * decorators, otherwise limit/offset/search are silently dropped and every list
 * endpoint falls back to its default page size.
 */
export class PaginationDto {
    @ApiPropertyOptional({ description: 'Number of items to return', default: 10, maximum: APP_CONSTANTS.PAGINATION.MAX_LIMIT })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(APP_CONSTANTS.PAGINATION.MAX_LIMIT)
    limit?: number;

    @ApiPropertyOptional({ description: 'Number of items to skip', default: 0 })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(0)
    offset?: number;

    @ApiPropertyOptional({ description: 'Search term for filtering' })
    @IsOptional()
    @IsString()
    search?: string;
}

export class PaginatedResultDto<T> {
    data: T[];
    meta: {
        total: number;
        limit: number;
        offset: number;
    };
}

export function calculatePagination(page: number, limit: number, total: number) {
    const totalPages = Math.ceil(total / limit);
    return {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
    };
}

export function generateSlug(text: string): string {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')        // Replace spaces with -
        .replace(/[^\w\-]+/g, '')    // Remove all non-word chars
        .replace(/\-\-+/g, '-');     // Replace multiple - with single -
}
