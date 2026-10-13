import { apiClient } from './client';
import { fetchAllPages, type PaginatedResponse } from './pagination';

export const usersApi = {
  /** Single page of users (server-side search). Returns { data, meta }. */
  getPage: async (params?: { limit?: number; offset?: number; search?: string }): Promise<PaginatedResponse<any>> => {
    const { data } = await apiClient.get('/users', { params });
    return data;
  },
  /** Every user across all pages. */
  getAll: async (): Promise<PaginatedResponse<any>> => {
    return fetchAllPages('/users');
  },
};
