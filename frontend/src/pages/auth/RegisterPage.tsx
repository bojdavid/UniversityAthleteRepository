import * as React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { authApi } from '../../lib/api/auth';
import { apiClient } from '../../lib/api/client';
import { useAuthStore } from '../../lib/stores/authStore';
import { Card } from '../../components/common/Card';
import { cn } from '../../lib/utils/cn';
import { AthleteRegistrationForm, type AthleteForm } from '../../components/auth/AthleteRegistrationForm';
import { CoachRegistrationForm, type CoachForm } from '../../components/auth/CoachRegistrationForm';

interface Department {
  id: string;
  name: string;
}

interface Faculty {
  id: string;
  name: string;
  departments: Department[];
}

interface Sport {
  id: string;
  name: string;
}

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { setAuth, token } = useAuthStore();
  const [serverError, setServerError] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<'ATHLETE' | 'COACH'>('ATHLETE');

  const [faculties, setFaculties] = React.useState<Faculty[]>([]);
  const [sports, setSports] = React.useState<Sport[]>([]);

  React.useEffect(() => {
    // Fetch faculties and sports on mount
    const fetchData = async () => {
      try {
        const [facRes, sportsRes] = await Promise.all([
          apiClient.get<Faculty[]>('/faculties/with-departments'),
          apiClient.get<{data: Sport[]}>('/sports')
        ]);
        setFaculties(facRes.data);
        setSports(sportsRes.data.data);
      } catch (e) {
        console.error('Failed to fetch reference data', e);
      }
    };
    fetchData();
  }, []);

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleTabSwitch = (tab: 'ATHLETE' | 'COACH') => {
    setActiveTab(tab);
    setServerError('');
  };

  const onAthleteSubmit = async (data: AthleteForm) => {
    try {
      setServerError('');
      const payload = {
        user: { email: data.email, passwordHash: data.password, role: 'athlete' },
        profile: { 
          firstName: data.firstName, 
          lastName: data.lastName, 
          phoneNumber: data.phoneNumber,
          matricNumber: data.matricNumber,
          yearOfEntry: data.yearOfEntry,
          facultyId: data.facultyId,
          departmentId: data.departmentId,
          sportIds: data.sportIds
        },
      };

      await authApi.registerAthlete(payload);
      
      const loginResponse = await authApi.login({ email: data.email, password: data.password });
      setAuth(loginResponse.accessToken, loginResponse.user);
      navigate('/dashboard');
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Failed to register as athlete. Please try again.');
    }
  };

  const onCoachSubmit = async (data: CoachForm) => {
    try {
      setServerError('');
      const payload = {
        user: { email: data.email, passwordHash: data.password, role: 'coach' },
        profile: { 
          firstName: data.firstName, 
          lastName: data.lastName, 
          phoneNumber: data.phoneNumber,
          staffId: data.staffId
        },
      };

      await authApi.registerCoach(payload);
      
      const loginResponse = await authApi.login({ email: data.email, password: data.password });
      setAuth(loginResponse.accessToken, loginResponse.user);
      navigate('/dashboard');
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Failed to register as coach. Please try again.');
    }
  };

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
            />
          )}
        </Card>
      </div>
    </div>
  );
};

