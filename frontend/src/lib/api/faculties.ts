import { apiClient } from './client';
import { getSessionCache, setSessionCache } from '../utils/cache';

const CACHE_TTL = 15 * 60 * 1000; // 15 minutes
const CACHE_KEY = 'faculties_cache';

export const facultiesApi = {
  getWithDepartments: async () => {
    const cached = getSessionCache<any>(CACHE_KEY, CACHE_TTL);
    if (cached) return cached;
    
    const { data } = await apiClient.get('/faculties/with-departments');
    setSessionCache(CACHE_KEY, data);
    return data;
  },
  getAll: async () => {
    return facultiesApi.getWithDepartments();
  },
};
