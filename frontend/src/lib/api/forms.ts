import { apiClient } from './client';

export const formsApi = {
  getAssignedForms: async () => {
    const { data } = await apiClient.get('/forms/athlete/assigned');
    return data;
  },
  getForm: async (id: string) => {
    const { data } = await apiClient.get(`/forms/${id}`);
    return data;
  },
  getFormResponses: async (id: string) => {
    const { data } = await apiClient.get(`/forms/${id}/responses`);
    return data;
  },
  submitForm: async (id: string, responses: any[]) => {
    const { data } = await apiClient.post(`/forms/${id}/submit`, { responses });
    return data;
  },
  getMyForms: async () => {
    const { data } = await apiClient.get('/forms/coach/my-forms');
    return data;
  },
  exportFormResponses: async (id: string) => {
    const { data } = await apiClient.get(`/forms/${id}/export`);
    return data;
  },
  createForm: async (payload: any) => {
    const { data } = await apiClient.post('/forms', payload);
    return data;
  },
  updateForm: async (id: string, payload: any) => {
    const { data } = await apiClient.patch(`/forms/${id}`, payload);
    return data;
  }
};
