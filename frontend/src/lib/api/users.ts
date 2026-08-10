import { apiClient } from './client';

export const usersApi = {
  getAll: async (limit: number = 100) => {
    const { data } = await apiClient.get(`/users?limit=${limit}`);
    return data;
  }
};
