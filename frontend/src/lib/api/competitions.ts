import { apiClient } from './client';
import { fetchAllPages } from './pagination';
import type {
  CompetitionType,
  CompetitionCriteria,
  Competition,
  AthletePerformanceData,
  ReviewStatusType,
} from '../types';

export const competitionsApi = {
  // 1. Competition Types
  getTypes: async (): Promise<CompetitionType[]> => {
    const { data } = await apiClient.get('/competitions/types');
    return data || [];
  },

  getAllTypes: async (): Promise<CompetitionType[]> => {
    const { data } = await apiClient.get('/competitions/types/all');
    return data || [];
  },

  createType: async (payload: Partial<CompetitionType>): Promise<CompetitionType> => {
    const { data } = await apiClient.post('/competitions/types', payload);
    return data;
  },

  updateType: async (id: string, payload: Partial<CompetitionType>): Promise<CompetitionType> => {
    const { data } = await apiClient.patch(`/competitions/types/${id}`, payload);
    return data;
  },

  // 2. Competition Criteria (Coach-Managed)
  getCriteria: async (params?: {
    sportId?: string;
    competitionTypeId?: string;
    year?: number;
    isActive?: boolean;
  }): Promise<CompetitionCriteria[]> => {
    const { data } = await apiClient.get('/competitions/criteria', { params });
    return data || [];
  },

  getAllCriteria: async (params?: {
    sportId?: string;
    competitionTypeId?: string;
    year?: number;
    isActive?: boolean;
  }): Promise<CompetitionCriteria[]> => {
    const { data } = await apiClient.get('/competitions/criteria', { params });
    return data || [];
  },

  getCriteriaById: async (id: string): Promise<CompetitionCriteria> => {
    const { data } = await apiClient.get(`/competitions/criteria/${id}`);
    return data;
  },

  createCriteria: async (payload: any): Promise<CompetitionCriteria> => {
    const { data } = await apiClient.post('/competitions/criteria', payload);
    return data;
  },

  updateCriteria: async (id: string, payload: any): Promise<CompetitionCriteria> => {
    const { data } = await apiClient.patch(`/competitions/criteria/${id}`, payload);
    return data;
  },

  deleteCriteria: async (id: string): Promise<{ message: string }> => {
    const { data } = await apiClient.delete(`/competitions/criteria/${id}`);
    return data;
  },

  // 3. Athlete Competition Participations
  recordParticipation: async (payload: any): Promise<Competition> => {
    const { data } = await apiClient.post('/competitions', payload);
    return data;
  },

  submit: async (payload: any): Promise<Competition> => {
    const { data } = await apiClient.post('/competitions', payload);
    return data;
  },

  directCreate: async (payload: any): Promise<Competition> => {
    const { data } = await apiClient.post('/competitions/direct', payload);
    return data;
  },

  getCompetitions: async (params?: {
    athleteProfileId?: string;
    sportId?: string;
    reviewStatus?: ReviewStatusType;
    year?: number;
    competitionTypeId?: string;
    limit?: number;
    offset?: number;
    search?: string;
  }): Promise<{ data: Competition[]; meta: any }> => {
    const { data } = await apiClient.get('/competitions', { params });
    return data;
  },

  getMyCompetitions: async (athleteProfileId?: string): Promise<Competition[]> => {
    // Scope to the athlete; without it this endpoint would page through every competition in the system
    if (!athleteProfileId) return [];
    return (await fetchAllPages<Competition>('/competitions', { athleteProfileId })).data;
  },

  getPendingCompetitions: async (): Promise<Competition[]> => {
    const { data } = await apiClient.get('/competitions/pending');
    return Array.isArray(data) ? data : data.data || [];
  },

  getPending: async (params?: { sportId?: string }): Promise<Competition[]> => {
    const { data } = await apiClient.get('/competitions/pending', { params });
    return Array.isArray(data) ? data : data.data || [];
  },

  getSportRecords: async (sportId: string): Promise<Competition[]> => {
    return (await fetchAllPages<Competition>('/competitions', { sportId })).data;
  },

  getAthleteCompetitions: async (athleteProfileId: string): Promise<{ data: Competition[]; meta: any }> => {
    const data = await fetchAllPages<Competition>(`/competitions/athlete/${athleteProfileId}`);
    return data;
  },

  getById: async (id: string): Promise<Competition> => {
    const { data } = await apiClient.get(`/competitions/${id}`);
    return data;
  },

  updateCompetition: async (id: string, payload: any): Promise<Competition> => {
    const { data } = await apiClient.patch(`/competitions/${id}`, payload);
    return data;
  },

  reviewCompetition: async (id: string, payload: { status: ReviewStatusType; reviewComments?: string }): Promise<Competition> => {
    const { data } = await apiClient.patch(`/competitions/${id}/review`, payload);
    return data;
  },

  review: async (id: string, payload: { status: ReviewStatusType; reviewComments?: string }): Promise<Competition> => {
    const { data } = await apiClient.patch(`/competitions/${id}/review`, payload);
    return data;
  },

  deleteCompetition: async (id: string): Promise<{ message: string }> => {
    const { data } = await apiClient.delete(`/competitions/${id}`);
    return data;
  },

  // 4. Performance Tracking
  getAthletePerformance: async (athleteProfileId: string): Promise<AthletePerformanceData> => {
    const { data } = await apiClient.get(`/competitions/performance/athlete/${athleteProfileId}`);
    return data;
  },

  getPublicAthletePerformance: async (athleteProfileId: string): Promise<AthletePerformanceData> => {
    const { data } = await apiClient.get(`/competitions/performance/public/${athleteProfileId}`);
    return data;
  },
};
