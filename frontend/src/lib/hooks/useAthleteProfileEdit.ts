import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import { useAuthStore } from '../stores/authStore';
import type { AthleteFormValues } from '../components/athlete/AthleteProfileForm';

interface ReferenceData {
  id: string;
  name: string;
}

interface Faculty extends ReferenceData {
  departments: ReferenceData[];
}

export const useAthleteProfileEdit = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [sports, setSports] = useState<ReferenceData[]>([]);
  const [defaultValues, setDefaultValues] = useState<AthleteFormValues | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'athlete') {
      navigate('/dashboard');
      return;
    }

    const fetchData = async () => {
      try {
        const [profileRes, facRes, sportsRes] = await Promise.all([
          apiClient.get(`/athletes/${user.athleteProfileId}`),
          apiClient.get<Faculty[]>('/faculties/with-departments'),
          apiClient.get<{ data: ReferenceData[] }>('/sports')
        ]);

        setFaculties(facRes.data);
        setSports(sportsRes.data.data);

        const profile = profileRes.data;
        setDefaultValues({
          firstName: profile.firstName,
          lastName: profile.lastName,
          otherName: profile.otherName || '',
          phoneNumber: profile.phoneNumber || '',
          profilePhoto: profile.profilePhoto || '',
          gender: profile.gender || '',
          dateOfBirth: profile.dateOfBirth || '',
          biography: profile.biography || '',
          facultyId: profile.faculty?.id || '',
          departmentId: profile.department?.id || '',
          sportIds: profile.sports?.map((s: any) => s.id) || []
        });
      } catch (err) {
        setError('Failed to load profile data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, navigate]);

  const onSubmit = async (data: AthleteFormValues) => {
    try {
      setIsSubmitting(true);
      setError('');
      setSuccess(false);

      const payload = { ...data };
      await apiClient.patch(`/athletes/${user?.athleteProfileId}`, payload);
      setSuccess(true);
      setIsEditing(false);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    loading,
    success,
    error,
    isEditing,
    setIsEditing,
    isSubmitting,
    faculties,
    sports,
    defaultValues,
    onSubmit
  };
};
