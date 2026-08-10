import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { authApi } from '../../lib/api/auth';
import { Button } from '../../lib/components/common/Button';
import { Input } from '../../lib/components/common/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../lib/components/common/Card';
import { Shield } from 'lucide-react';

const resetPasswordSchema = z.object({
  newPassword: z.string().min(5, 'Password must be at least 5 characters'),
  confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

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
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordForm) => {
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
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader>
              <CardTitle className="text-error">Invalid Request</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-on-surface-muted mb-4">No reset token provided. Please request a new password reset link.</p>
              <Link to="/forgot-password">
                <Button className="w-full">Request New Link</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-2 mb-8">
          <Shield className="w-12 h-12 text-primary" />
          <h1 className="text-h3 font-bold text-primary">AthleteRepo</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Set New Password</CardTitle>
            <CardDescription>
              Enter your new password below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="p-4 bg-success/10 text-success rounded-md text-sm border border-success/20 text-center">
                <p className="font-semibold mb-1">Password reset successfully!</p>
                <p>Redirecting to login...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {apiError && (
                  <div className="p-3 text-sm text-error bg-error/10 border border-error/20 rounded-md">
                    {apiError}
                  </div>
                )}

                <Input
                  label="New Password"
                  type="password"
                  placeholder="••••••••"
                  {...register('newPassword')}
                  error={errors.newPassword?.message}
                />

                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="••••••••"
                  {...register('confirmPassword')}
                  error={errors.confirmPassword?.message}
                />

                <Button type="submit" className="w-full" isLoading={loading}>
                  Reset Password
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
