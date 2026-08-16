import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../shared/Card';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { UseFormRegister, FieldErrors } from 'react-hook-form';

interface ForgotPasswordFormProps {
  success: boolean;
  apiError?: string;
  register: UseFormRegister<any>;
  handleSubmit: any;
  onSubmit: (data: any) => void;
  errors: FieldErrors<any>;
  loading: boolean;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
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
      <div className="h-2 bg-gradient-to-r from-[#002147] via-[#FFD700] to-[#002147]" />

      <CardHeader className="pt-6 px-6 sm:px-8">
        <CardTitle className="text-xl font-extrabold text-[#002147]">Forgot Credentials?</CardTitle>
        <CardDescription className="text-xs text-slate-500 mt-1">
          Enter your registered institutional email to receive secure recovery instructions.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-6 sm:px-8 pb-6">
        {success ? (
          <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl text-xs font-medium border border-emerald-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p>If an account with that email exists, recovery instructions have been dispatched to your inbox.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {apiError && (
              <div className="p-3 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl font-semibold">
                {apiError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#002147] uppercase tracking-wider block">
                Institutional Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@university.edu.ng"
                  {...register('email')}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#002147] focus:bg-white transition-all"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-rose-600 font-semibold">{errors.email.message as string}</p>
              )}
            </div>

            <Button type="submit" variant="accent" size="lg" className="w-full text-sm font-bold shadow-md" isLoading={loading}>
              Send Password Reset Link
            </Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="flex justify-center text-xs text-slate-500 bg-slate-50 py-4 border-t border-slate-100">
        <Link to="/login" className="text-[#002147] font-bold hover:underline inline-flex items-center gap-1.5">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sign In</span>
        </Link>
      </CardFooter>
    </Card>
  );
};
