import { useState, useEffect } from 'react';
import { useAuthStore } from '../../stores/authStore';
import { athletesApi } from '../../api/athletes';
import { apiClient } from '../../api/client';
import type { AthleteProfile } from '../../types';

export const useAthleteDashboard = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<AthleteProfile | null>(null);
  const [pendingFormsCount, setPendingFormsCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.athleteProfileId) {
        setLoading(false);
        return;
      }
      try {
        const [data, formsRes] = await Promise.all([
          athletesApi.getById(user.athleteProfileId),
          apiClient.get('/forms/athlete/assigned').catch(() => ({ data: [] })),
        ]);
        setProfile(data);
        const forms = formsRes.data || [];
        setPendingFormsCount(forms.filter((f: any) => !f.isSubmitted).length);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to fetch athlete profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  return { user, profile, pendingFormsCount, loading, error };
};
