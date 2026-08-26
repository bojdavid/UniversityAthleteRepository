import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { apiClient } from '../../../lib/api/client';
import { useAuthStore } from '../../../lib/stores/authStore';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { CoachProfileForm, type CoachFormValues } from '../../../lib/components/coach/CoachProfileForm';
import { UserCheck } from 'lucide-react';

export const CoachProfileEdit: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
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
          profilePhoto: profile.profilePhoto || profile.profileImageUrl || '',
          gender: profile.gender || '',
          biography: profile.biography || '',
          office: profile.office || '',
          staffId: profile.staffId || '',
          sportId: profile.sport?.id || '',
          socialHandles: profile.socialHandles || { twitter: '', instagram: '', linkedin: '' }
        });
      } catch (err) {
        toast.error('Failed to load coach profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, navigate]);

  const onSubmit = async (data: CoachFormValues) => {
    try {
      setIsSubmitting(true);

      const payload: any = { ...data };
      if (!payload.sportId) payload.sportId = undefined;
      if (!payload.gender) payload.gender = undefined;
      if (!payload.otherName) payload.otherName = undefined;
      if (!payload.phoneNumber) payload.phoneNumber = undefined;
      if (!payload.office) payload.office = undefined;
      if (!payload.biography) payload.biography = undefined;
      if (!payload.profilePhoto) payload.profilePhoto = undefined;
      if (!payload.dateOfBirth) payload.dateOfBirth = undefined;

      await apiClient.patch(`/coaches/${user?.coachProfileId}`, payload);
      toast.success('Coaching profile updated successfully.');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !defaultValues) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading coach profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
          <UserCheck className="w-3.5 h-3.5" />
          Coaching Directorate Profile
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
          Edit Coaching Profile
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Maintain your institutional headshot, official staff credentials, philosophy, and varsity contacts.
        </p>
      </div>

      <CoachProfileForm
        defaultValues={defaultValues}
        sports={sports}
        onSubmit={onSubmit}
        isLoading={isSubmitting}
      />
    </div>
  );
};


