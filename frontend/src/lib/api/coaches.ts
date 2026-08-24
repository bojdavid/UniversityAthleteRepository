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
  },
  assignCaptain: async (coachId: string, athleteId: string, sportId: string) => {
    const { data } = await apiClient.post(
      `/coaches/${coachId}/captain/${athleteId}/sport/${sportId}`,
    );
    return data;
  },
  revokeCaptain: async (coachId: string, athleteId: string, sportId: string) => {
    const { data } = await apiClient.delete(
      `/coaches/${coachId}/captain/${athleteId}/sport/${sportId}`,
    );
    return data;
  },
  getCurrentCaptains: async (coachId: string, sportId: string) => {
    const { data } = await apiClient.get(
      `/coaches/${coachId}/captains/sport/${sportId}`,
    );
    return data;
  },
};
