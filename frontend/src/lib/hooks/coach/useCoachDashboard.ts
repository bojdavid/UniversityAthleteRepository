import { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import { useAuthStore } from '../../stores/authStore';

export const useCoachDashboard = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<any>(null);
  const [sport, setSport] = useState<any>(null);
  const [athletes, setAthletes] = useState<any[]>([]);
  const [forms, setForms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.coachProfileId) {
        setLoading(false);
        return;
      }
      try {
        const profileRes = await apiClient.get(`/coaches/${user.coachProfileId}`);
        const fetchedProfile = profileRes.data;
        setProfile(fetchedProfile);

        if (fetchedProfile.sport?.id) {
          setSport(fetchedProfile.sport);

          const athletesRes = await apiClient.get(`/athletes/sport/${fetchedProfile.sport.id}`);
          setAthletes(athletesRes.data || []);
        }

        const formsRes = await apiClient.get('/forms/coach/my-forms');
        setForms(formsRes.data || []);
      } catch (error) {
        console.error('Failed to fetch coach dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return { user, profile, sport, athletes, forms, loading };
};
