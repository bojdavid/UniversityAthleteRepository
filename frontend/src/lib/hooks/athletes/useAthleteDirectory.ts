import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiClient } from '../../api/client';

export const useAthleteDirectory = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') || '';

  const [athletes, setAthletes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialQuery);
  const [selectedSport, setSelectedSport] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const fetchAthletes = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/athletes');
      setAthletes(res.data?.data || res.data || []);
    } catch (err) {
      console.error('Failed to fetch athletes', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAthletes();
  }, []);

  const getFacultyName = (f: any): string => {
    if (!f) return '';
    if (typeof f === 'string') return f;
    if (typeof f === 'object' && f.name) return f.name;
    return '';
  };

  const getDepartmentName = (d: any): string => {
    if (!d) return '';
    if (typeof d === 'string') return d;
    if (typeof d === 'object' && d.name) return d.name;
    return '';
  };

  const filteredAthletes = useMemo(() => {
    return athletes.filter((athlete) => {
      const fullName = `${athlete.firstName || ''} ${athlete.lastName || ''}`.toLowerCase();
      const matric = (athlete.matricNumber || athlete.matricNo || '').toLowerCase();
      const sports = (athlete.sports || []).map((s: any) => s.name?.toLowerCase() || '');
      const faculty = getFacultyName(athlete.faculty).toLowerCase();
      const department = getDepartmentName(athlete.department).toLowerCase();
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        fullName.includes(query) ||
        matric.includes(query) ||
        faculty.includes(query) ||
        department.includes(query) ||
        sports.some((s: string) => s.includes(query));

      const matchesSport =
        selectedSport === 'all' || sports.some((s: string) => s.includes(selectedSport.toLowerCase()));

      const matchesStatus =
        selectedStatus === 'all' ||
        (selectedStatus === 'approved' &&
          (athlete.verificationStatus === 'approved' || athlete.verificationStatus === 'verified')) ||
        (selectedStatus === 'pending' && athlete.verificationStatus === 'pending');

      return matchesSearch && matchesSport && matchesStatus;
    });
  }, [athletes, search, selectedSport, selectedStatus]);

  const availableSports = useMemo(() => {
    const sportsSet = new Set<string>();
    athletes.forEach((a) => {
      (a.sports || []).forEach((s: any) => {
        if (s.name) sportsSet.add(s.name);
      });
    });
    return Array.from(sportsSet);
  }, [athletes]);

  const resetFilters = () => {
    setSearch('');
    setSelectedSport('all');
    setSelectedStatus('all');
  };

  return {
    athletes,
    filteredAthletes,
    availableSports,
    loading,
    search,
    setSearch,
    selectedSport,
    setSelectedSport,
    selectedStatus,
    setSelectedStatus,
    resetFilters,
  };
};
