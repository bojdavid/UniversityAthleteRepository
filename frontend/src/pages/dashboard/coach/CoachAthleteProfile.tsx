import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../../lib/components/shared/Button';
import { ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { AthleteProfileSummary } from '../../../lib/components/athlete/AthleteProfileSummary';
import { CoachAthleteProfileHeader } from '../../../lib/components/coach/CoachAthleteProfileHeader';
import { useCoachAthleteProfile } from '../../../lib/hooks/coach/useCoachAthleteProfile';

export const CoachAthleteProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { profile, loading, error, approving, handleApprove } = useCoachAthleteProfile(id);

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

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <Link to="/dashboard/roster" className="inline-flex items-center gap-2 text-xs font-bold text-[#002147] hover:text-blue-900 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Squad Roster
        </Link>
        <div className="flex items-center gap-3">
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
        </div>
      </div>

      {/* Main Dossier Header */}
      <CoachAthleteProfileHeader profile={profile} />

      {/* Summary Component */}
      <AthleteProfileSummary profile={profile} />
    </div>
  );
};
