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
      if (!user?.coachProfileId) {
        setLoading(false);
        return;
      }
      try {
        const coachRes = await apiClient.get(`/coaches/${user.coachProfileId}`);
        setProfile(coachRes.data);
        const sportId = coachRes.data.sport?.id;
        if (sportId) {
          const res = await apiClient.get(`/athletes/sport/${sportId}`);
          setAthletes(res.data || []);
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
  };
};
