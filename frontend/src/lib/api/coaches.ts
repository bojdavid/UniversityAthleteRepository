import { apiClient } from './client';
import { fetchAllPages, type PaginatedResponse } from './pagination';

export const coachesApi = {
  getProfile: async (id: string) => {
    const { data } = await apiClient.get(`/coaches/${id}`);
    return data;
  },
  /** Single page of coaches. Returns { data, meta }. */
  getPage: async (params?: { limit?: number; offset?: number; search?: string; status?: string }): Promise<PaginatedResponse<any>> => {
    const { data } = await apiClient.get('/coaches', { params });
    return data;
  },
  /** Every coach across all pages (optionally filtered by comma-separated status). */
  getAll: async (params?: { search?: string; status?: string }): Promise<PaginatedResponse<any>> => {
    return fetchAllPages('/coaches', params);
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
