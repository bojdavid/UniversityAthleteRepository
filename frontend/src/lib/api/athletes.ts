import { apiClient } from './client';
import { getSessionCache, setSessionCache, clearSessionCache } from '../utils/cache';

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const CACHE_PREFIX = 'athletes_sport_';

export const athletesApi = {
  getProfile: async (id: string) => {
    const { data } = await apiClient.get(`/athletes/${id}`);
    return data;
  },
  getById: async (id: string) => {
    const { data } = await apiClient.get(`/athletes/${id}`);
    return data;
  },
  getPublicProfile: async (id: string) => {
    const { data } = await apiClient.get(`/athletes/${id}/public`);
    return data;
  },
  getAll: async (params?: { limit?: number; offset?: number; search?: string }) => {
    const { data } = await apiClient.get('/athletes', { params });
    return data;
  },
  getSportAthletes: async (sportId: string) => {
    const cacheKey = `${CACHE_PREFIX}${sportId}`;
    const cached = getSessionCache<any[]>(cacheKey, CACHE_TTL);
    
    if (cached) {
      return cached;
    }

    const { data } = await apiClient.get(`/athletes/sport/${sportId}`);
    const result = Array.isArray(data) ? data : data.data || [];
    
    setSessionCache(cacheKey, result);
    return result;
  },
  updateProfile: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/athletes/${id}`, payload);
    // Invalidate caches since athlete details/sport might have changed
    clearSessionCache(CACHE_PREFIX);
    return data;
  },
  update: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/athletes/${id}`, payload);
    // Invalidate caches since athlete details/sport might have changed
    clearSessionCache(CACHE_PREFIX);
    return data;
  },
  approveAthlete: async (id: string, notes: string = 'Approved') => {
    const { data } = await apiClient.patch(`/athletes/${id}/approve`, { notes });
    return data;
  },
};
