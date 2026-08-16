import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { authApi } from '../../lib/api/auth';
import { Trophy } from 'lucide-react';
import { ForgotPasswordForm } from '../../lib/components/auth/ForgotPasswordForm';

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const ForgotPasswordPage: React.FC = () => {
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [apiError, setApiError] = React.useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      setLoading(true);
      setApiError('');
      await authApi.forgotPassword(data);
      setSuccess(true);
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Failed to process request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#002147_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-3 mb-6 group">
          <div className="w-12 h-12 rounded-2xl bg-[#002147] text-[#FFD700] flex items-center justify-center shadow-lg border border-[#FFD700]/30 group-hover:scale-105 transition-transform">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tight text-[#002147] block">UI ATHLETICS</span>
            <span className="text-[10px] font-bold tracking-widest text-[#FFD700] bg-[#002147] px-1.5 py-0.2 rounded uppercase block">
              Repository Portal
            </span>
          </div>
        </Link>

        <ForgotPasswordForm
          success={success}
          apiError={apiError}
          register={register}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          errors={errors}
          loading={loading}
        />
      </div>
    </div>
  );
};
