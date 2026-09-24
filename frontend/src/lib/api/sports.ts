import { apiClient } from './client';
import type { Sport } from '../types';
import { getSessionCache, setSessionCache, clearSessionCache } from '../utils/cache';

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const CACHE_KEY = 'sports_cache';

export const sportsApi = {
  getAll: async (params?: { limit?: number; offset?: number; search?: string }): Promise<Sport[]> => {
    // Only cache if there are no search params
    const noParams = !params || (!params.limit && !params.offset && !params.search);
    
    if (noParams) {
      const cached = getSessionCache<Sport[]>(CACHE_KEY, CACHE_TTL);
      if (cached) return cached;
    }
    
    const { data } = await apiClient.get('/sports', { params: { limit: 100, ...params } });
    const result = data.data || (Array.isArray(data) ? data : []);
    
    if (noParams) {
      setSessionCache(CACHE_KEY, result);
    }
    
    return result;
  },
  getById: async (id: string): Promise<Sport> => {
    const { data } = await apiClient.get(`/sports/${id}`);
    return data;
  },
  create: async (payload: { name: string; description?: string; isActive?: boolean }): Promise<Sport> => {
    const { data } = await apiClient.post('/sports', payload);
    clearSessionCache(CACHE_KEY);
    return data;
  },
  update: async (id: string, payload: Partial<Sport>): Promise<Sport> => {
    const { data } = await apiClient.patch(`/sports/${id}`, payload);
    clearSessionCache(CACHE_KEY);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/sports/${id}`);
    clearSessionCache(CACHE_KEY);
  }
};
