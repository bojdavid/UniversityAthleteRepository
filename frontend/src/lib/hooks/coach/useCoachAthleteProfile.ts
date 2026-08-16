import { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';

export const useCoachAthleteProfile = (id?: string) => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [approving, setApproving] = useState(false);

  const fetchProfile = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const res = await apiClient.get(`/athletes/${id}`);
      setProfile(res.data);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load athlete profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const handleApprove = async () => {
    if (!profile) return;
    setApproving(true);
    try {
      await apiClient.patch(`/athletes/${profile.id}/approve`, { notes: 'Approved from coach roster management' });
      await fetchProfile();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to approve athlete');
    } finally {
      setApproving(false);
    }
  };

  return {
    profile,
    loading,
    error,
    approving,
    handleApprove,
  };
};
