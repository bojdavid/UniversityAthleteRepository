import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/authStore';
import { athletesApi } from '../../api/athletes';
import { sportsApi } from '../../api/sports';
import { facultiesApi } from '../../api/faculties';
import type { Faculty, Sport } from '../../types';

export const useAthleteProfileEdit = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<any>(null);
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [defaultValues, setDefaultValues] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.athleteProfileId) {
        setLoading(false);
        return;
      }
      try {
        const [profileData, facultiesData, sportsData] = await Promise.all([
          athletesApi.getById(user.athleteProfileId),
          facultiesApi.getAll(),
          sportsApi.getAll(),
        ]);
        setProfile(profileData);
        setFaculties(facultiesData);
        setSports(sportsData);

        setDefaultValues({
          firstName: profileData.firstName || '',
          lastName: profileData.lastName || '',
          phoneNumber: profileData.phoneNumber || '',
          gender: profileData.gender || 'male',
          dateOfBirth: profileData.dateOfBirth ? profileData.dateOfBirth.split('T')[0] : '',
          level: profileData.level || 100,
          facultyId: profileData.faculty?.id || '',
          departmentId: profileData.department?.id || '',
          profilePhoto: profileData.profilePhoto || profileData.profileImageUrl || '',
          sportIds: (profileData.sports || []).map((s: any) => s.id),
        });
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const onSubmit = async (data: any) => {
    if (!user?.athleteProfileId) return;
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      await athletesApi.update(user.athleteProfileId, {
        ...data,
        level: Number(data.level),
      });
      setSuccess(true);
      setIsEditing(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update athlete profile');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    profile,
    faculties,
    sports,
    loading,
    isEditing,
    setIsEditing,
    isSubmitting,
    saving: isSubmitting,
    success,
    error,
    serverError: error,
    defaultValues,
    formData: defaultValues,
    setFormData: setDefaultValues,
    onSubmit,
    handleUpdate: onSubmit,
  };
};
