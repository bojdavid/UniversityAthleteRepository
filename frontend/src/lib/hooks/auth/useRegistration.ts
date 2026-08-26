import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuthStore } from '../../stores/authStore';
import { facultiesApi } from '../../api/faculties';
import { sportsApi } from '../../api/sports';
import { authApi } from '../../api/auth';
import type { Faculty, Sport } from '../../types';

export const useRegistration = () => {
  const [role, setRole] = useState<'ATHLETE' | 'COACH'>('ATHLETE');
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMetadata, setLoadingMetadata] = useState(true);

  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        setLoadingMetadata(true);
        const [facultiesData, sportsData] = await Promise.all([
          facultiesApi.getAll(),
          sportsApi.getAll(),
        ]);
        setFaculties(facultiesData);
        setSports(sportsData);
      } catch (err) {
        console.error('Failed to load faculties/sports metadata', err);
      } finally {
        setLoadingMetadata(false);
      }
    };
    fetchMetadata();
  }, []);

  const handleAthleteSubmit = async (data: any) => {
    setLoading(true);
    try {
      const payload = {
        user: {
          email: data.email,
          passwordHash: data.password,
          role: 'athlete',
        },
        profile: {
          firstName: data.firstName,
          lastName: data.lastName,
          phoneNumber: data.phoneNumber,
          matricNumber: data.matricNumber,
          yearOfEntry: data.yearOfEntry,
          facultyId: data.facultyId,
          departmentId: data.departmentId,
          gender: data.gender,
          dateOfBirth: data.dateOfBirth,
          sportIds: data.sportIds || [],
        },
      };
      await authApi.registerAthlete(payload);

      const loginResponse = await authApi.login({ email: data.email, password: data.password });
      setAuth(loginResponse.accessToken || loginResponse.token!, loginResponse.user);
      toast.success('Registration successful! Welcome aboard.');
      navigate('/dashboard');
    } catch (err: any) {
      const msg = err.response?.data?.message;
      const text = Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to complete athlete registration';
      toast.error(text);
    } finally {
      setLoading(false);
    }
  };

  const handleCoachSubmit = async (data: any) => {
    setLoading(true);
    try {
      const payload = {
        user: {
          email: data.email,
          passwordHash: data.password,
          role: 'coach',
        },
        profile: {
          firstName: data.firstName,
          lastName: data.lastName,
          phoneNumber: data.phoneNumber,
          staffId: data.staffId,
          sportId: data.sportId,
        },
      };
      await authApi.registerCoach(payload);

      const loginResponse = await authApi.login({ email: data.email, password: data.password });
      setAuth(loginResponse.accessToken || loginResponse.token!, loginResponse.user);
      toast.success('Registration successful! Welcome aboard.');
      navigate('/dashboard');
    } catch (err: any) {
      const msg = err.response?.data?.message;
      const text = Array.isArray(msg) ? msg.join(', ') : msg || 'Failed to complete coach registration';
      toast.error(text);
    } finally {
      setLoading(false);
    }
  };

  const handleTabSwitch = (tab: 'ATHLETE' | 'COACH' | 'athlete' | 'coach') => {
    setRole(tab.toUpperCase() as 'ATHLETE' | 'COACH');
  };

  return {
    role,
    setRole,
    activeTab: role,
    setActiveTab: setRole,
    handleTabSwitch,
    faculties,
    sports,
    loading,
    loadingMetadata,
    handleAthleteSubmit,
    handleCoachSubmit,
    onAthleteSubmit: handleAthleteSubmit,
    onCoachSubmit: handleCoachSubmit,
  };
};
