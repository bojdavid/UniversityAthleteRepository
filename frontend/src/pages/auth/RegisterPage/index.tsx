import * as React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../../lib/stores/authStore';
import { Card } from '../../../lib/components/common/Card';
import { cn } from '../../../lib/utils/cn';
import { useRegistration } from '../../../lib/hooks/useRegistration';
import { AthleteRegistrationForm } from '../../../lib/components/auth/AthleteRegistrationForm';
import { CoachRegistrationForm } from '../../../lib/components/auth/CoachRegistrationForm';

export const RegisterPage: React.FC = () => {
  const { token } = useAuthStore();
  const {
    serverError,
    activeTab,
    faculties,
    sports,
    handleTabSwitch,
    onAthleteSubmit,
    onCoachSubmit
  } = useRegistration();

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl">
        <h2 className="mt-6 text-center text-h1 text-primary font-bold">
          Create an Account
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <Card className="shadow-modal overflow-hidden">
          <div className="flex border-b border-border">
            <button
              type="button"
              onClick={() => handleTabSwitch('ATHLETE')}
              className={cn(
                'flex-1 py-3 text-sm font-semibold transition-colors',
                activeTab === 'ATHLETE' ? 'bg-surface text-primary border-b-2 border-primary' : 'bg-surface-hover text-on-surface-muted hover:text-on-surface'
              )}
            >
              Athlete
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('COACH')}
              className={cn(
                'flex-1 py-3 text-sm font-semibold transition-colors',
                activeTab === 'COACH' ? 'bg-surface text-primary border-b-2 border-primary' : 'bg-surface-hover text-on-surface-muted hover:text-on-surface'
              )}
            >
              Coach
            </button>
          </div>

          {activeTab === 'ATHLETE' ? (
            <AthleteRegistrationForm 
              onSubmit={onAthleteSubmit} 
              serverError={serverError} 
              faculties={faculties} 
              sports={sports} 
            />
          ) : (
            <CoachRegistrationForm 
              onSubmit={onCoachSubmit} 
              serverError={serverError}
              sports={sports}
            />
          )}
        </Card>
      </div>
    </div>
  );
};
