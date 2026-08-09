import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../../lib/api/client';
import { useAuthStore } from '../../../lib/stores/authStore';
import { Button } from '../../../components/common/Button';
import { Spinner } from '../../../components/common/Spinner';
import { Edit2 } from 'lucide-react';
import { AthleteProfileForm, type AthleteFormValues } from '../../../components/athlete/AthleteProfileForm';

interface ReferenceData {
  id: string;
  name: string;
}

interface Faculty extends ReferenceData {
  departments: ReferenceData[];
}

export const AthleteProfileEdit: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState('');
  const [isEditing, setIsEditing] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const [faculties, setFaculties] = React.useState<Faculty[]>([]);
  const [sports, setSports] = React.useState<ReferenceData[]>([]);
  const [defaultValues, setDefaultValues] = React.useState<AthleteFormValues | null>(null);

  React.useEffect(() => {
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

  if (loading || !defaultValues) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-s4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display font-bold text-primary">Athlete Profile</h1>
          <p className="text-on-surface-muted mt-1">View and update your personal and academic information.</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)}>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      <AthleteProfileForm
        defaultValues={defaultValues}
        faculties={faculties}
        sports={sports}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        onSubmit={onSubmit}
        isLoading={isSubmitting}
        error={error}
        success={success}
      />
    </div>
  );
};

