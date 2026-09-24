import { apiClient } from './client';

const CACHE_TTL = 15 * 60 * 1000; // 15 minutes
let facultiesCache: any = null;
let facultiesFetchTime = 0;

export const facultiesApi = {
  getWithDepartments: async () => {
    const now = Date.now();
    if (facultiesCache && now - facultiesFetchTime < CACHE_TTL) {
      return facultiesCache;
    }
    const { data } = await apiClient.get('/faculties/with-departments');
    facultiesCache = data;
    facultiesFetchTime = now;
    return data;
  },
  getAll: async () => {
    return facultiesApi.getWithDepartments();
  },
};
