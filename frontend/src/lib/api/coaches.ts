import { apiClient } from './client';

export const coachesApi = {
  getProfile: async (id: string) => {
    const { data } = await apiClient.get(`/coaches/${id}`);
    return data;
  },
  getAll: async (limit: number = 100) => {
    const { data } = await apiClient.get(`/coaches?limit=${limit}`);
    return data;
  },
  updateProfile: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/coaches/${id}`, payload);
    return data;
  },
  approveCoach: async (id: string) => {
    const { data } = await apiClient.patch(`/coaches/${id}/approve`);
    return data;
  }
};
