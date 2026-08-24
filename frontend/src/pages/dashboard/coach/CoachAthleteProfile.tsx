import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../../lib/components/shared/Button';
import { ArrowLeft, Loader2, CheckCircle2, Shield, UserMinus, UserCheck } from 'lucide-react';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { AthleteProfileSummary } from '../../../lib/components/athlete/AthleteProfileSummary';
import { CoachAthleteProfileHeader } from '../../../lib/components/coach/CoachAthleteProfileHeader';
import { AssignCaptainModal } from '../../../lib/components/coach/AssignCaptainModal';
import { useCoachAthleteProfile } from '../../../lib/hooks/coach/useCoachAthleteProfile';
import { useCaptainManagement } from '../../../lib/hooks/captain/useCaptainManagement';
import { useAuthStore } from '../../../lib/stores/authStore';

export const CoachAthleteProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();
  const isCoach = user?.role === 'coach';

  const {
    profile,
    loading,
    error,
    approving,
    handleApprove,
    refetch,
    isCaptainForCoachSport,
    activeCaptainRecord,
    coachSportId,
  } = useCoachAthleteProfile(id);

  const captainSportId = coachSportId ?? activeCaptainRecord?.sport?.id;

  const {
    currentCaptains,
    pendingAssignment,
    openAssignModal,
    cancelAssign,
    confirmAssign,
    revokeCapt,
    submitting,
    actionError,
    isAtLimitOf2,
  } = useCaptainManagement({ sportId: captainSportId });

  const [revokeError, setRevokeError] = React.useState<string | null>(null);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading athlete dossier...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-sm font-bold text-rose-600">{error || 'Athlete record not found'}</p>
        <Link to="/dashboard/roster">
          <Button variant="outline" size="sm">Back to Roster</Button>
        </Link>
      </div>
    );
  }

  const isVerified = profile.verificationStatus === 'approved' || profile.verificationStatus === 'verified';
  const sportName = captainSportId
    ? (currentCaptains[0]?.sport?.name ?? profile.athleteSports?.[0]?.sport?.name ?? 'Your Sport')
    : 'Your Sport';

  const handleRevoke = async () => {
    if (!profile || !captainSportId) return;
    setRevokeError(null);
    try {
      await revokeCapt(profile.id);
      await refetch();
    } catch (err: any) {
      setRevokeError(err?.response?.data?.message ?? 'Failed to revoke captain');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <Link
          to="/dashboard/roster"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#002147] hover:text-blue-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Squad Roster
        </Link>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Approve Varsity Clearance */}
          {!isVerified && (
            <Button
              variant="accent"
              size="sm"
              onClick={handleApprove}
              disabled={approving}
              className="text-xs font-bold shadow-xs"
            >
              {approving ? <Loader2 className="w-4 h-4 animate-spin mr-1.5" /> : <CheckCircle2 className="w-4 h-4 mr-1.5" />}
              Approve Varsity Clearance
            </Button>
          )}

          {/* Captain Actions - Only Head Coaches have access to assign/revoke captains */}
          {isCoach && captainSportId && (
            <>
              {isCaptainForCoachSport ? (
                /* Revoke Captain */
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRevoke}
                  disabled={submitting}
                  className="text-xs font-bold text-rose-600 border-rose-200 hover:bg-rose-50 shadow-xs"
                  id="revoke-captain-btn"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                  ) : (
                    <UserMinus className="w-4 h-4 mr-1.5" />
                  )}
                  Revoke Captain
                </Button>
              ) : isAtLimitOf2 ? (
                /* At limit — disabled with tooltip-like note */
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg cursor-not-allowed select-none">
                  <Shield className="w-3.5 h-3.5" />
                  Captain Limit Reached (2/2)
                </div>
              ) : (
                /* Assign Captain */
                <Button
                  variant="accent"
                  size="sm"
                  onClick={() => openAssignModal(profile)}
                  disabled={submitting}
                  className="text-xs font-bold shadow-xs"
                  id="assign-captain-btn"
                >
                  <UserCheck className="w-4 h-4 mr-1.5" />
                  Assign as Captain
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Revoke error banner */}
      {revokeError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl px-4 py-3">
          {revokeError}
        </div>
      )}

      {/* Main Dossier Header */}
      <CoachAthleteProfileHeader profile={profile} />

      {/* Summary Component */}
      <AthleteProfileSummary profile={profile} />

      {/* Assign Captain Confirmation Modal */}
      {pendingAssignment && captainSportId && (
        <AssignCaptainModal
          athlete={pendingAssignment}
          sportName={sportName}
          currentCaptains={currentCaptains}
          onConfirm={async () => {
            await confirmAssign();
            await refetch();
          }}
          onCancel={cancelAssign}
          submitting={submitting}
          error={actionError}
        />
      )}
    </div>
  );
};
