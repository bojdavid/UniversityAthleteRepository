import { apiClient } from './client';
import type { Sport } from '../types';

export const sportsApi = {
  getAll: async (params?: { limit?: number; offset?: number; search?: string }): Promise<Sport[]> => {
    const { data } = await apiClient.get('/sports', { params: { limit: 100, ...params } });
    return data.data || (Array.isArray(data) ? data : []);
  },
  getById: async (id: string): Promise<Sport> => {
    const { data } = await apiClient.get(`/sports/${id}`);
    return data;
  },
  create: async (payload: { name: string; description?: string; isActive?: boolean }): Promise<Sport> => {
    const { data } = await apiClient.post('/sports', payload);
    return data;
  },
  update: async (id: string, payload: Partial<Sport>): Promise<Sport> => {
    const { data } = await apiClient.patch(`/sports/${id}`, payload);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/sports/${id}`);
  }
};
