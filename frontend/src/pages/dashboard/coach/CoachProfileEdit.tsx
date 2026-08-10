import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../../lib/api/client';
import { useAuthStore } from '../../../lib/stores/authStore';
import { Spinner } from '../../../lib/components/common/Spinner';
import { CoachProfileForm, type CoachFormValues } from '../../../lib/components/coach/CoachProfileForm';

export const CoachProfileEdit: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState('');
  const [sports, setSports] = React.useState<any[]>([]);
  const [defaultValues, setDefaultValues] = React.useState<CoachFormValues | null>(null);

  React.useEffect(() => {
    if (!user || user.role !== 'coach') {
      navigate('/dashboard');
      return;
    }

    const fetchData = async () => {
      try {
        const [profileRes, sportsRes] = await Promise.all([
          apiClient.get(`/coaches/${user.coachProfileId}`),
          apiClient.get('/sports')
        ]);
        const profile = profileRes.data;
        setSports(sportsRes.data.data || []);

        setDefaultValues({
          firstName: profile.firstName || '',
          lastName: profile.lastName || '',
          otherName: profile.otherName || '',
          phoneNumber: profile.phoneNumber || '',
          profilePhoto: profile.profilePhoto || '',
          gender: profile.gender || '',
          biography: profile.biography || '',
          office: profile.office || '',
          staffId: profile.staffId || '',
          sportId: profile.sport?.id || '',
        });
      } catch (err) {
        setError('Failed to load profile data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, navigate]);

  const onSubmit = async (data: CoachFormValues) => {
    try {
      setIsSubmitting(true);
      setError('');
      setSuccess(false);

      const payload = { ...data };
      if (!payload.sportId) payload.sportId = undefined;
      if (!payload.gender) payload.gender = undefined;

      await apiClient.patch(`/coaches/${user?.coachProfileId}`, payload);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !defaultValues) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-s4">
      <div>
        <h1 className="text-display font-bold text-primary">Edit Profile</h1>
        <p className="text-on-surface-muted mt-1">Update your personal contact information.</p>
      </div>

      <CoachProfileForm
        defaultValues={defaultValues}
        sports={sports}
        onSubmit={onSubmit}
        isLoading={isSubmitting}
        error={error}
        success={success}
      />
    </div>
  );
};

