import * as React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import { useLogin } from '../../lib/hooks/auth/useLogin';
import { LoginForm } from '../../lib/components/auth/LoginForm';

export const LoginPage: React.FC = () => {
  const {
    token,
    serverError,
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
  } = useLogin();

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#002147_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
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

        <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
          Sign In to Portal
        </h2>
        <p className="mt-1.5 text-center text-xs sm:text-sm text-slate-500">
          Access your varsity athlete profile, coaching roster, or admin console
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <LoginForm
          serverError={serverError || undefined}
          register={register}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          errors={errors}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
};
