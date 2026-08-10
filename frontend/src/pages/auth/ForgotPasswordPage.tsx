import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { authApi } from '../../lib/api/auth';
import { Button } from '../../lib/components/common/Button';
import { Input } from '../../lib/components/common/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../lib/components/common/Card';
import { Shield } from 'lucide-react';

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export const ForgotPasswordPage: React.FC = () => {
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [apiError, setApiError] = React.useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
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
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-2 mb-8">
          <Shield className="w-12 h-12 text-primary" />
          <h1 className="text-h3 font-bold text-primary">AthleteRepo</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Forgot Password</CardTitle>
            <CardDescription>
              Enter your email address and we'll send you a link to reset your password.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="p-4 bg-success/10 text-success rounded-md text-sm border border-success/20">
                If an account with that email exists, a password reset link has been sent. Please check your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {apiError && (
                  <div className="p-3 text-sm text-error bg-error/10 border border-error/20 rounded-md">
                    {apiError}
                  </div>
                )}

                <Input
                  label="Email"
                  type="email"
                  placeholder="name@university.edu.ng"
                  {...register('email')}
                  error={errors.email?.message}
                />

                <Button type="submit" className="w-full" isLoading={loading}>
                  Send Reset Link
                </Button>
              </form>
            )}
          </CardContent>
          <CardFooter className="flex justify-center text-sm text-on-surface-muted">
            Remember your password?{' '}
            <Link to="/login" className="text-primary hover:underline ml-1 font-medium">
              Log in
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
