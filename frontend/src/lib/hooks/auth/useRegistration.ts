import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/authStore';
import { facultiesApi } from '../../api/faculties';
import { sportsApi } from '../../api/sports';
import { authApi } from '../../api/auth';
import type { Faculty, Sport } from '../../types';

export const useRegistration = () => {
  const [role, setRole] = useState<'ATHLETE' | 'COACH'>('ATHLETE');
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setAuth } = useAuthStore();

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [facultiesData, sportsData] = await Promise.all([
          facultiesApi.getAll(),
          sportsApi.getAll(),
        ]);
        setFaculties(facultiesData);
        setSports(sportsData);
      } catch (err) {
        console.error('Failed to load faculties/sports metadata', err);
      }
    };
    fetchMetadata();
  }, []);

  const handleAthleteSubmit = async (data: any) => {
    setServerError(null);
    setLoading(true);
    try {
      const payload = {
        email: data.email,
        password: data.password,
        role: 'athlete' as const,
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNumber: data.phoneNumber,
        matricNumber: data.matricNumber,
        facultyId: data.facultyId,
        departmentId: data.departmentId,
        level: data.level,
        gender: data.gender,
        dateOfBirth: data.dateOfBirth,
        sportIds: data.sportIds || [],
      };
      const response = await authApi.register(payload);
      if (response?.accessToken || response?.token) {
        setAuth(response.accessToken || response.token, response.user);
      }
      setSuccess(true);
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Failed to complete athlete registration');
    } finally {
      setLoading(false);
    }
  };

  const handleCoachSubmit = async (data: any) => {
    setServerError(null);
    setLoading(true);
    try {
      const payload = {
        email: data.email,
        password: data.password,
        role: 'coach' as const,
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNumber: data.phoneNumber,
        sportId: data.sportId,
        qualification: data.qualification,
        coachingExperience: data.coachingExperience,
        specialization: data.specialization,
      };
      const response = await authApi.register(payload);
      if (response?.accessToken || response?.token) {
        setAuth(response.accessToken || response.token, response.user);
      }
      setSuccess(true);
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Failed to complete coach registration');
    } finally {
      setLoading(false);
    }
  };

  const handleTabSwitch = (tab: 'ATHLETE' | 'COACH' | 'athlete' | 'coach') => {
    setRole(tab.toUpperCase() as 'ATHLETE' | 'COACH');
    setServerError(null);
  };

  return {
    role,
    setRole,
    activeTab: role,
    setActiveTab: setRole,
    handleTabSwitch,
    faculties,
    sports,
    serverError: serverError || undefined,
    success,
    loading,
    handleAthleteSubmit,
    handleCoachSubmit,
    onAthleteSubmit: handleAthleteSubmit,
    onCoachSubmit: handleCoachSubmit,
  };
};
