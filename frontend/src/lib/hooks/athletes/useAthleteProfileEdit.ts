import { useState, useEffect } from 'react';
import { toast } from 'sonner';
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
        toast.error(err.response?.data?.message || 'Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const onSubmit = async (data: any) => {
    if (!user?.athleteProfileId) return;
    setIsSubmitting(true);

    try {
      const payload: any = { ...data };
      if (payload.gender === '') payload.gender = undefined;
      if (payload.dateOfBirth === '') payload.dateOfBirth = undefined;
      if (payload.otherName === '') payload.otherName = undefined;
      if (payload.biography === '') payload.biography = undefined;
      if (payload.profilePhoto === '') payload.profilePhoto = undefined;
      if (payload.phoneNumber === '') payload.phoneNumber = undefined;
      if (payload.level) {
        payload.level = Number(payload.level);
      } else {
        delete payload.level;
      }

      await athletesApi.update(user.athleteProfileId, payload);
      toast.success('Athlete profile updated successfully.');
      setIsEditing(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update athlete profile');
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
    defaultValues,
    formData: defaultValues,
    setFormData: setDefaultValues,
    onSubmit,
    handleUpdate: onSubmit,
  };
};
