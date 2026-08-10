import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth';
import { useAuthStore } from '../stores/authStore';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(5, 'Password must be at least 5 characters'),
});

export type LoginForm = z.infer<typeof loginSchema>;

export const useLogin = () => {
  const navigate = useNavigate();
  const { setAuth, token } = useAuthStore();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      setServerError('');
      const response = await authApi.login(data);
      setAuth(response.accessToken, response.user);
      navigate('/dashboard');
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
    }
  };

  return {
    token,
    serverError,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit
  };
};
