import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { authApi } from '../../api/auth';
import { useAuthStore } from '../../stores/authStore';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const useLogin = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const { setAuth, token } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    try {
      const response = await authApi.login(data);
      const authToken = response.accessToken || response.token || '';
      setAuth(authToken, response.user);
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  return {
    token,
    serverError,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
  };
};
