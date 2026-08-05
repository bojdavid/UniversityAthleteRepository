import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
    @ApiPropertyOptional({ description: 'Number of items to return', default: 10 })
    limit?: number;

    @ApiPropertyOptional({ description: 'Number of items to skip', default: 0 })
    offset?: number;

    @ApiPropertyOptional({ description: 'Search term for filtering' })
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
