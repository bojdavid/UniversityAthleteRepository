import { useState, useEffect } from 'react';
import { useAthleteDashboard } from '../athletes/useAthleteDashboard';
import { athletesApi } from '../../api/athletes';

export const useAthleteMembers = () => {
  const { profile, loading: profileLoading } = useAthleteDashboard();
  const [selectedSportId, setSelectedSportId] = useState<string | null>(null);
  const [members, setMembers] = useState<any[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);

  useEffect(() => {
    if (profile?.sports && profile.sports.length > 0 && !selectedSportId) {
      setSelectedSportId(profile.sports[0].id);
    }
  }, [profile, selectedSportId]);

  useEffect(() => {
    const fetchMembers = async () => {
      if (!selectedSportId) return;
      setLoadingMembers(true);
      try {
        const athletes = await athletesApi.getSportAthletes(selectedSportId);
        setMembers(athletes || []);
      } catch (err) {
        console.error('Failed to fetch sport members', err);
      } finally {
        setLoadingMembers(false);
      }
    };

    fetchMembers();
  }, [selectedSportId]);

  return {
    profile,
    profileLoading,
    selectedSportId,
    setSelectedSportId,
    members,
    loadingMembers,
  };
};
