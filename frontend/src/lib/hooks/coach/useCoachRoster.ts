import { useState, useEffect, useMemo } from 'react';
import { useAuthStore } from '../../stores/authStore';
import { apiClient } from '../../api/client';

export const useCoachRoster = () => {
  const { user } = useAuthStore();
  const [athletes, setAthletes] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        if (user.coachProfileId) {
          // Coach flow
          const coachRes = await apiClient.get(`/coaches/${user.coachProfileId}`);
          const coachData = coachRes.data;
          setProfile(coachData);

          const sportId: string | undefined =
            coachData.coachSports?.find((cs: any) => cs.isActive)?.sport?.id ??
            coachData.sport?.id ??
            undefined;

          if (sportId) {
            const res = await apiClient.get(`/athletes/sport/${sportId}`);
            setAthletes(res.data || []);
          } else {
            setAthletes([]);
          }
        } else if (user.isCaptain && user.athleteProfileId) {
          // Captain flow: resolve captain sport from athlete profile
          const athleteRes = await apiClient.get(`/athletes/${user.athleteProfileId}`);
          const athleteData = athleteRes.data;
          
          const captainHistory = athleteData.captainHistories?.find((h: any) => h.isCurrent);
          const activeSport = captainHistory?.sport ?? athleteData.sports?.[0] ?? athleteData.athleteSports?.[0]?.sport;
          const sportId = activeSport?.id;

          setProfile({
            verificationStatus: 'approved',
            sport: activeSport,
            isCaptainView: true,
          });

          if (sportId) {
            const res = await apiClient.get(`/athletes/sport/${sportId}`);
            setAthletes(res.data || []);
          } else {
            setAthletes([]);
          }
        } else {
          setAthletes([]);
        }
      } catch (err) {
        console.error('Failed to fetch roster athletes', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const filteredAthletes = useMemo(() => {
    return athletes.filter((athlete) => {
      const matchesSearch =
        athlete.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        athlete.lastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        athlete.matricNumber?.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesFilter = true;
      if (filterStatus === 'pending') {
        matchesFilter = athlete.verificationStatus !== 'approved';
      } else if (filterStatus === 'verified') {
        matchesFilter = athlete.verificationStatus === 'approved';
      } else if (filterStatus === 'graduated') {
        matchesFilter = athlete.sportStatus === 'graduated';
      } else if (filterStatus === 'active') {
        matchesFilter = athlete.sportStatus === 'active';
      }

      return matchesSearch && matchesFilter;
    });
  }, [athletes, searchQuery, filterStatus]);

  // Derive sport ID to expose to consumers (roster page, captain section)
  const sportId: string | undefined =
    profile?.coachSports?.find((cs: any) => cs.isActive)?.sport?.id ??
    profile?.sport?.id ??
    undefined;

  return {
    profile,
    athletes,
    setAthletes,
    loading,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    filteredAthletes,
    sportId,
  };
};
