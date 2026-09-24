import { apiClient } from './client';
import type { Sport } from '../types';

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
let sportsCache: Sport[] | null = null;
let sportsFetchTime = 0;

export const sportsApi = {
  getAll: async (params?: { limit?: number; offset?: number; search?: string }): Promise<Sport[]> => {
    // Only cache if there are no search params
    const noParams = !params || (!params.limit && !params.offset && !params.search);
    const now = Date.now();
    
    if (noParams && sportsCache && now - sportsFetchTime < CACHE_TTL) {
      return sportsCache;
    }
    
    const { data } = await apiClient.get('/sports', { params: { limit: 100, ...params } });
    const result = data.data || (Array.isArray(data) ? data : []);
    
    if (noParams) {
      sportsCache = result;
      sportsFetchTime = now;
    }
    
    return result;
  },
  getById: async (id: string): Promise<Sport> => {
    const { data } = await apiClient.get(`/sports/${id}`);
    return data;
  },
  create: async (payload: { name: string; description?: string; isActive?: boolean }): Promise<Sport> => {
    const { data } = await apiClient.post('/sports', payload);
    sportsCache = null; // Invalidate cache
    return data;
  },
  update: async (id: string, payload: Partial<Sport>): Promise<Sport> => {
    const { data } = await apiClient.patch(`/sports/${id}`, payload);
    sportsCache = null; // Invalidate cache
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/sports/${id}`);
    sportsCache = null; // Invalidate cache
  }
};
