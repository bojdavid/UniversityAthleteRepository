import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';
import { Card, CardContent, CardFooter } from '../shared/Card';
import { Lock, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';
import type { UseFormRegister, FieldErrors } from 'react-hook-form';

interface LoginFormProps {
  register: UseFormRegister<any>;
  handleSubmit: any;
  onSubmit: (data: any) => void;
  errors: FieldErrors<any>;
  isSubmitting: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  register,
  handleSubmit,
  onSubmit,
  errors,
  isSubmitting,
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <Card className="rounded-3xl border border-slate-200 shadow-xl bg-white overflow-hidden">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="h-2 bg-gradient-to-r from-[#002147] via-[#FFD700] to-[#002147]" />

        <CardContent className="space-y-4 pt-6 px-6 sm:px-8">

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#002147] uppercase tracking-wider block">
              Institutional Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                {...register('email')}
                placeholder="user@university.edu.ng"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#002147] focus:bg-white transition-all"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-600 font-semibold">{errors.email.message as string}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#002147] uppercase tracking-wider">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs font-semibold text-[#002147] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#002147] focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#002147] transition-colors p-0.5 focus:outline-none"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-rose-600 font-semibold">{errors.password.message as string}</p>
            )}
          </div>

          {/* Demo Admin credentials hint */}
          <div className="bg-[#E4F1FF]/60 border border-[#002147]/10 p-3 rounded-xl text-xs text-slate-600">
            <span className="font-bold text-[#002147] block mb-0.5">Admin Demo Access:</span>
            <span className="font-mono text-[11px] text-slate-700 block">admin@university.edu.ng / Admin@1234</span>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 px-6 sm:px-8 pb-8 pt-2">
          <Button
            type="submit"
            variant="accent"
            size="lg"
            className="w-full text-sm font-bold shadow-md"
            isLoading={isSubmitting}
          >
            Sign In to Repository
          </Button>

          <div className="text-xs text-center text-slate-500 pt-2 border-t border-slate-100 w-full">
            Don't have an athlete or coach account?{' '}
            <Link to="/register" className="font-bold text-[#002147] hover:underline inline-flex items-center gap-1 ml-1">
              <span>Register here</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
};
