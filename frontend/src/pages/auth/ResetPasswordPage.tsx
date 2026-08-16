import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { authApi } from '../../lib/api/auth';
import { Button } from '../../lib/components/shared/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../lib/components/shared/Card';
import { Trophy } from 'lucide-react';
import { ResetPasswordForm } from '../../lib/components/auth/ResetPasswordForm';

const resetPasswordSchema = z
  .object({
    newPassword: z.string().min(5, 'Password must be at least 5 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [apiError, setApiError] = React.useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) return;

    try {
      setLoading(true);
      setApiError('');
      await authApi.resetPassword({ token, newPassword: data.newPassword });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Failed to reset password. The token may be invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card className="rounded-3xl border border-slate-200 shadow-xl bg-white p-6 text-center">
            <CardHeader>
              <CardTitle className="text-rose-600 font-extrabold">Invalid Request</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500 mb-6">No reset token provided. Please request a new password reset link.</p>
              <Link to="/forgot-password">
                <Button variant="accent" className="w-full font-bold">Request New Link</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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

        <ResetPasswordForm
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
