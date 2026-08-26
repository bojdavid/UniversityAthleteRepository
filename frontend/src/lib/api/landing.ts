import { apiClient } from './client';

export interface SportStatItem {
  name: string;
  athleteCount: number;
}

export interface LandingPageStats {
  athletes: number;
  verifiedRecords: number;
  verifiedPercentage: number;
  sports: number;
  sportsStats: SportStatItem[];
}

export const landingApi = {
  getStats: async (): Promise<LandingPageStats> => {
    const { data } = await apiClient.get<LandingPageStats>('/landing-page/stats');
    return data;
  },
};
