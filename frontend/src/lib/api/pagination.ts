import { apiClient } from './client';

/** Maximum page size accepted by the backend (APP_CONSTANTS.PAGINATION.MAX_LIMIT). */
export const MAX_PAGE_SIZE = 100;

export interface PaginationMeta {
  total: number;
  limit: number;
  offset: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/**
 * Fetches every page of a paginated list endpoint and returns the combined result.
 *
 * Use this for places that genuinely need the whole collection (dropdowns, coach
 * rosters, personal history). For large, user-facing lists prefer real pagination
 * or "load more" so the UI only requests what it shows.
 */
export async function fetchAllPages<T = any>(
  url: string,
  params: Record<string, any> = {},
  pageSize: number = MAX_PAGE_SIZE,
): Promise<PaginatedResponse<T>> {
  const limit = Math.min(pageSize, MAX_PAGE_SIZE);
  const items: T[] = [];
  let offset = 0;
  let total = Infinity;

  // Hard stop to avoid runaway loops if the server misreports totals
  for (let guard = 0; guard < 1000 && offset < total; guard++) {
    const { data } = await apiClient.get(url, { params: { ...params, limit, offset } });
    const page: T[] = Array.isArray(data) ? data : data?.data || [];

    // Non-paginated endpoint — return as-is
    if (Array.isArray(data) || !data?.meta) {
      return { data: page, meta: { total: page.length, limit: page.length, offset: 0 } };
    }

    items.push(...page);
    total = Number(data.meta.total ?? items.length);
    if (page.length === 0) break;
    offset += page.length;
  }

  return { data: items, meta: { total: items.length, limit: items.length, offset: 0 } };
}
