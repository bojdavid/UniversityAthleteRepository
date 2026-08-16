import { apiClient } from './client';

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
    const { data } = await apiClient.get(`/athletes/sport/${sportId}`);
    return Array.isArray(data) ? data : data.data || [];
  },
  updateProfile: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/athletes/${id}`, payload);
    return data;
  },
  update: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/athletes/${id}`, payload);
    return data;
  },
  approveAthlete: async (id: string, notes: string = 'Approved') => {
    const { data } = await apiClient.patch(`/athletes/${id}/approve`, { notes });
    return data;
  },
};
