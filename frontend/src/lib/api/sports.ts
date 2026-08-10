import { apiClient } from './client';

export const sportsApi = {
  getAll: async () => {
    const { data } = await apiClient.get('/sports');
    return data.data || data; // handle wrapped response if necessary
  }
};
