import { apiClient } from './client';

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const sportAthletesCache: Record<string, { data: any; fetchTime: number }> = {};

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
    const now = Date.now();
    const cached = sportAthletesCache[sportId];
    
    if (cached && now - cached.fetchTime < CACHE_TTL) {
      return cached.data;
    }

    const { data } = await apiClient.get(`/athletes/sport/${sportId}`);
    const result = Array.isArray(data) ? data : data.data || [];
    
    sportAthletesCache[sportId] = { data: result, fetchTime: now };
    return result;
  },
  updateProfile: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/athletes/${id}`, payload);
    // Invalidate caches since athlete details/sport might have changed
    for (const key in sportAthletesCache) delete sportAthletesCache[key];
    return data;
  },
  update: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/athletes/${id}`, payload);
    // Invalidate caches since athlete details/sport might have changed
    for (const key in sportAthletesCache) delete sportAthletesCache[key];
    return data;
  },
  approveAthlete: async (id: string, notes: string = 'Approved') => {
    const { data } = await apiClient.patch(`/athletes/${id}/approve`, { notes });
    return data;
  },
};
