import { apiClient } from './client';
import type { User } from '../stores/authStore';

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export const authApi = {
  login: async (credentials: any): Promise<LoginResponse> => {
    const { data } = await apiClient.post<LoginResponse>('/auth/login', credentials);
    return data;
  },
  registerAthlete: async (payload: any) => {
    const { data } = await apiClient.post('/auth/register/athlete', payload);
    return data;
  },
  registerCoach: async (payload: any) => {
    const { data } = await apiClient.post('/auth/register/coach', payload);
    return data;
  },
  forgotPassword: async (payload: { email: string }) => {
    const { data } = await apiClient.post('/auth/forgot-password', payload);
    return data;
  },
  resetPassword: async (payload: any) => {
    const { data } = await apiClient.post('/auth/reset-password', payload);
    return data;
  },
};
