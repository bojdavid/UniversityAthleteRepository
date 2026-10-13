import { apiClient } from './client';
import { fetchAllPages } from './pagination';
import type {
  Achievement,
  AchievementType,
  ReviewStatusType,
} from '../types';

export const achievementsApi = {
  getTypes: async (): Promise<AchievementType[]> => {
    const { data } = await apiClient.get('/achievements/types');
    return data || [];
  },

  submitAchievement: async (payload: any): Promise<Achievement> => {
    const { data } = await apiClient.post('/achievements', payload);
    return data;
  },

  submit: async (payload: any): Promise<Achievement> => {
    const { data } = await apiClient.post('/achievements', payload);
    return data;
  },

  directCreate: async (payload: any): Promise<Achievement> => {
    const { data } = await apiClient.post('/achievements/direct', payload);
    return data;
  },

  getAchievements: async (params?: {
    athleteProfileId?: string;
    sportId?: string;
    reviewStatus?: ReviewStatusType;
    medalResult?: string;
    year?: number;
    limit?: number;
    offset?: number;
    search?: string;
  }): Promise<{ data: Achievement[]; meta: any }> => {
    const { data } = await apiClient.get('/achievements', { params });
    return data;
  },

  getMyAchievements: async (athleteProfileId?: string): Promise<Achievement[]> => {
    // Scope to the athlete; without it this endpoint would page through every achievement in the system
    if (!athleteProfileId) return [];
    return (await fetchAllPages<Achievement>('/achievements', { athleteProfileId })).data;
  },

  getPendingAchievements: async (): Promise<Achievement[]> => {
    const { data } = await apiClient.get('/achievements/pending');
    return Array.isArray(data) ? data : data.data || [];
  },

  getPending: async (params?: { sportId?: string }): Promise<Achievement[]> => {
    const { data } = await apiClient.get('/achievements/pending', { params });
    return Array.isArray(data) ? data : data.data || [];
  },

  getSportAchievements: async (sportId: string): Promise<Achievement[]> => {
    return (await fetchAllPages<Achievement>('/achievements', { sportId })).data;
  },

  getAthleteAchievements: async (athleteProfileId: string): Promise<{ data: Achievement[]; meta: any }> => {
    const data = await fetchAllPages<Achievement>(`/achievements/athlete/${athleteProfileId}`);
    return data;
  },

  getMyPerformance: async (athleteProfileId: string): Promise<any> => {
    const { data } = await apiClient.get(`/competitions/performance/athlete/${athleteProfileId}`);
    return data;
  },

  getById: async (id: string): Promise<Achievement> => {
    const { data } = await apiClient.get(`/achievements/${id}`);
    return data;
  },

  updateAchievement: async (id: string, payload: any): Promise<Achievement> => {
    const { data } = await apiClient.patch(`/achievements/${id}`, payload);
    return data;
  },

  reviewAchievement: async (id: string, payload: { status: ReviewStatusType; reviewComments?: string }): Promise<Achievement> => {
    const { data } = await apiClient.patch(`/achievements/${id}/review`, payload);
    return data;
  },

  review: async (id: string, payload: { status: ReviewStatusType; reviewComments?: string }): Promise<Achievement> => {
    const { data } = await apiClient.patch(`/achievements/${id}/review`, payload);
    return data;
  },

  deleteAchievement: async (id: string): Promise<{ message: string }> => {
    const { data } = await apiClient.delete(`/achievements/${id}`);
    return data;
  },
};
