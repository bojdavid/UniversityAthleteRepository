import * as React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Button } from '../../lib/components/common/Button';
import { Input } from '../../lib/components/common/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../lib/components/common/Card';
import { Shield } from 'lucide-react';
import { useLogin } from '../../lib/hooks/useLogin';

export const LoginPage: React.FC = () => {
  const {
    token,
    serverError,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit
  } = useLogin();

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center text-primary">
          <Shield className="w-12 h-12" />
        </div>
        <h2 className="mt-6 text-center text-display text-primary font-bold">
          Welcome Back
        </h2>
        <p className="mt-2 text-center text-sm text-on-surface-muted">
          Sign in to your account
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="shadow-modal">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>Enter your credentials to access the portal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              {serverError && (
                <div className="bg-error/10 text-error p-3 rounded-md text-sm border border-error/20">
                  {serverError}
                </div>
              )}
              <Input
                label="Email"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                placeholder="you@example.com"
              />
              <div className="space-y-1">
                <Input
                  label="Password"
                  type="password"
                  {...register('password')}
                  error={errors.password?.message}
                  placeholder="••••••••"
                />
                <div className="flex justify-end">
                  <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full" isLoading={isSubmitting}>
                Sign In
              </Button>
              <div className="text-sm text-center text-on-surface-muted">
                Don't have an account?{' '}
                <Link to="/register" className="font-semibold text-primary hover:underline">
                  Register here
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
};
