import * as React from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../shared/Card';
import type { UseFormRegister, FieldErrors } from 'react-hook-form';

interface ResetPasswordFormProps {
  success: boolean;
  apiError?: string;
  register: UseFormRegister<any>;
  handleSubmit: any;
  onSubmit: (data: any) => void;
  errors: FieldErrors<any>;
  loading: boolean;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  success,
  apiError,
  register,
  handleSubmit,
  onSubmit,
  errors,
  loading,
}) => {
  return (
    <Card className="rounded-3xl border border-slate-200 shadow-xl bg-white overflow-hidden">
      <CardHeader className="pt-6 px-6 sm:px-8">
        <CardTitle className="text-xl font-extrabold text-[#002147]">Set New Password</CardTitle>
        <CardDescription className="text-xs text-slate-500 mt-1">
          Enter your new password below.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-6 sm:px-8 pb-6">
        {success ? (
          <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-xs font-semibold border border-emerald-200 text-center">
            <p className="font-bold mb-1">Password reset successfully!</p>
            <p>Redirecting to login...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {apiError && (
              <div className="p-3 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl font-semibold">
                {apiError}
              </div>
            )}

            <Input
              label="New Password"
              type="password"
              placeholder="••••••••"
              {...register('newPassword')}
              error={errors.newPassword?.message as string}
            />

            <Input
              label="Confirm New Password"
              type="password"
              placeholder="••••••••"
              {...register('confirmPassword')}
              error={errors.confirmPassword?.message as string}
            />

            <Button type="submit" variant="accent" size="lg" className="w-full text-sm font-bold shadow-md" isLoading={loading}>
              Reset Password
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
};
