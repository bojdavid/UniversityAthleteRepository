import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import { useAuthStore } from '../stores/authStore';

export const useAthleteDashboard = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<any>(null);
  const [pendingFormsCount, setPendingFormsCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.athleteProfileId) {
        setLoading(false);
        return;
      }
      try {
        const [profileRes, formsRes] = await Promise.all([
          apiClient.get(`/athletes/${user.athleteProfileId}`),
          apiClient.get('/forms/athlete/assigned')
        ]);
        setProfile(profileRes.data);
        const allForms = formsRes.data || [];
        setPendingFormsCount(allForms.filter((f: any) => !f.isSubmitted).length);
      } catch (e) {
        console.error("Failed to fetch athlete profile", e);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user?.athleteProfileId]);

  return { user, profile, pendingFormsCount, loading };
};
