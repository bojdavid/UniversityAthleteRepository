import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { apiClient } from '../../api/client';
import { useAuthStore } from '../../stores/authStore';
import type { CaptainHistory } from '../../types';

export const useCoachAthleteProfile = (id?: string) => {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState<any>(null);
  const [coachProfile, setCoachProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [approving, setApproving] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const [athleteRes, coachRes] = await Promise.all([
        apiClient.get(`/athletes/${id}`),
        user?.coachProfileId
          ? apiClient.get(`/coaches/${user.coachProfileId}`)
          : Promise.resolve({ data: null }),
      ]);
      setProfile(athleteRes.data);
      setCoachProfile(coachRes.data);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load athlete profile');
    } finally {
      setLoading(false);
    }
  }, [id, user?.coachProfileId]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleApprove = async () => {
    if (!profile) return;
    setApproving(true);
    try {
      await apiClient.patch(`/athletes/${profile.id}/approve`, {
        notes: 'Approved from coach roster management',
      });
      toast.success('Athlete approved successfully.');
      await fetchProfile();
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to approve athlete');
    } finally {
      setApproving(false);
    }
  };

  // Resolve the coach's active sport ID from their profile data.
  // coachSports is an array of { sport: { id, name }, isActive } objects.
  const coachSportId: string | undefined =
    coachProfile?.coachSports?.find((cs: any) => cs.isActive)?.sport?.id ??
    coachProfile?.sport?.id ??
    undefined;

  // Derive the active captaincy record for this coach's sport
  const activeCaptainRecord: CaptainHistory | null =
    profile?.captainHistories?.find(
      (h: CaptainHistory) =>
        h.isCurrent &&
        (!coachSportId || h.sport?.id === coachSportId),
    ) ?? null;

  const isCaptainForCoachSport = activeCaptainRecord !== null;

  return {
    profile,
    coachProfile,
    loading,
    error,
    approving,
    handleApprove,
    refetch: fetchProfile,
    // captain helpers
    isCaptainForCoachSport,
    activeCaptainRecord,
    coachSportId,
  };
};
