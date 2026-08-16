import { apiClient } from './client';

export const facultiesApi = {
  getWithDepartments: async () => {
    const { data } = await apiClient.get('/faculties/with-departments');
    return data;
  },
  getAll: async () => {
    const { data } = await apiClient.get('/faculties/with-departments');
    return data;
  },
};
