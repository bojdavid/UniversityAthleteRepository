import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth';
import { apiClient } from '../api/client';
import { useAuthStore } from '../stores/authStore';
import type { AthleteForm } from '../components/auth/AthleteRegistrationForm';
import type { CoachForm } from '../components/auth/CoachRegistrationForm';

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

export const useRegistration = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [serverError, setServerError] = useState('');
  const [activeTab, setActiveTab] = useState<'ATHLETE' | 'COACH'>('ATHLETE');
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);

  useEffect(() => {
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
          staffId: data.staffId,
          sportId: data.sportId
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

  return {
    serverError,
    activeTab,
    faculties,
    sports,
    handleTabSwitch,
    onAthleteSubmit,
    onCoachSubmit
  };
};
