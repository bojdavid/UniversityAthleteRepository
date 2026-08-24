import { useState, useEffect, useCallback } from 'react';
import { coachesApi } from '../../api/coaches';
import { useAuthStore } from '../../stores/authStore';
import type { CaptainHistory, AthleteProfile } from '../../types';

interface UseCaptainManagementOptions {
  sportId?: string;
}

export const useCaptainManagement = ({ sportId }: UseCaptainManagementOptions) => {
  const { user } = useAuthStore();
  const coachId = user?.coachProfileId ?? '';

  const [currentCaptains, setCurrentCaptains] = useState<CaptainHistory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Confirmation modal state
  const [pendingAssignment, setPendingAssignment] = useState<AthleteProfile | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchCurrentCaptains = useCallback(async () => {
    if (!coachId || !sportId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await coachesApi.getCurrentCaptains(coachId, sportId);
      setCurrentCaptains(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Failed to load captains');
    } finally {
      setLoading(false);
    }
  }, [coachId, sportId]);

  useEffect(() => {
    fetchCurrentCaptains();
  }, [fetchCurrentCaptains]);

  /** Call when coach clicks "Assign as Captain" — opens confirmation modal */
  const openAssignModal = (athlete: AthleteProfile) => {
    setActionError(null);
    setPendingAssignment(athlete);
  };

  /** Called when coach dismisses the confirmation modal */
  const cancelAssign = () => {
    setPendingAssignment(null);
    setActionError(null);
  };

  /** Executes the assignment after modal confirmation */
  const confirmAssign = async () => {
    if (!pendingAssignment || !coachId || !sportId) return;
    setSubmitting(true);
    setActionError(null);
    try {
      await coachesApi.assignCaptain(coachId, pendingAssignment.id, sportId);
      setPendingAssignment(null);
      await fetchCurrentCaptains();
    } catch (err: any) {
      const msg = err?.response?.data?.message ?? 'Failed to assign captain';
      setActionError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  /** Revokes an existing captain — no modal needed (destructive confirmation in parent if desired) */
  const revokeCapt = async (athleteProfileId: string) => {
    if (!coachId || !sportId) return;
    setSubmitting(true);
    setActionError(null);
    try {
      await coachesApi.revokeCaptain(coachId, athleteProfileId, sportId);
      await fetchCurrentCaptains();
    } catch (err: any) {
      const msg = err?.response?.data?.message ?? 'Failed to revoke captain';
      setActionError(msg);
      throw err; // let caller surface it if needed
    } finally {
      setSubmitting(false);
    }
  };

  const isAtLimitOf2 = currentCaptains.length >= 2;

  const isCaptainOfSport = (athleteProfileId: string) =>
    currentCaptains.some((c) => c.athleteProfile?.id === athleteProfileId);

  return {
    currentCaptains,
    loading,
    error,
    // modal
    pendingAssignment,
    openAssignModal,
    cancelAssign,
    confirmAssign,
    // revoke
    revokeCapt,
    submitting,
    actionError,
    // derived helpers
    isAtLimitOf2,
    isCaptainOfSport,
    refresh: fetchCurrentCaptains,
  };
};
