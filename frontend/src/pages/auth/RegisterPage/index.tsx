import * as React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../../lib/stores/authStore';
import { Card } from '../../../lib/components/shared/Card';
import { cn } from '../../../lib/utils/cn';
import { useRegistration } from '../../../lib/hooks/auth/useRegistration';
import { AthleteRegistrationForm } from '../../../lib/components/auth/AthleteRegistrationForm';
import { CoachRegistrationForm } from '../../../lib/components/auth/CoachRegistrationForm';
import { Trophy, User, ShieldCheck } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { token } = useAuthStore();
  const {
    activeTab,
    faculties,
    sports,
    loadingMetadata,
    handleTabSwitch,
    onAthleteSubmit,
    onCoachSubmit
  } = useRegistration();

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#002147_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-xl relative z-10">
        <Link to="/" className="flex items-center justify-center gap-3 mb-4 group">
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
          Create Your Portal Account
        </h2>
        <p className="mt-1 text-center text-xs sm:text-sm text-slate-500">
          Join the official University of Ibadan athletic repository
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-xl relative z-10">
        <Card className="rounded-3xl border border-slate-200 shadow-xl bg-white overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-[#002147] via-[#FFD700] to-[#002147]" />

          {/* Registration Role Switcher */}
          <div className="flex border-b border-slate-200 bg-slate-50/70 p-1.5 gap-2">
            <button
              type="button"
              onClick={() => handleTabSwitch('ATHLETE')}
              className={cn(
                'flex-1 py-2.5 px-4 text-xs font-bold rounded-2xl transition-all flex items-center justify-center gap-2',
                activeTab === 'ATHLETE' 
                  ? 'bg-[#002147] text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              <User className="w-4 h-4" />
              <span>Student Athlete Registration</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('COACH')}
              className={cn(
                'flex-1 py-2.5 px-4 text-xs font-bold rounded-2xl transition-all flex items-center justify-center gap-2',
                activeTab === 'COACH' 
                  ? 'bg-[#002147] text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Coach Registration</span>
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'ATHLETE' ? (
              <AthleteRegistrationForm 
                onSubmit={onAthleteSubmit} 
                faculties={faculties} 
                sports={sports} 
                loadingMetadata={loadingMetadata}
              />
            ) : (
              <CoachRegistrationForm 
                onSubmit={onCoachSubmit} 
                sports={sports} 
                loadingMetadata={loadingMetadata}
              />
            )}

            {/* Cache Notice */}
            <div className="mt-6 p-3 bg-blue-50 border border-blue-100 rounded-xl text-center">
              <p className="text-xs text-blue-700 font-medium flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                Note: To ensure platform performance, public directories and rosters are cached. Please allow up to 5 minutes for your profile to appear publicly after registration.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

