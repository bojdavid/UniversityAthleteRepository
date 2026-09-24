import * as React from 'react';
import { Card, CardContent } from '../../../lib/components/shared/Card';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { AthleteRosterTable } from '../../../lib/components/coach/AthleteRosterTable';
import { CoachRosterHeader } from '../../../lib/components/coach/CoachRosterHeader';
import { CaptainRosterSection } from '../../../lib/components/coach/CaptainRosterSection';
import { useCoachRoster } from '../../../lib/hooks/coach/useCoachRoster';
import { useCaptainManagement } from '../../../lib/hooks/captain/useCaptainManagement';

export const CoachRoster: React.FC = () => {
  const {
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
  } = useCoachRoster();

  const {
    currentCaptains,
    loading: captainLoading,
    revokeCapt,
    submitting: captainSubmitting,
    actionError: captainError,
  } = useCaptainManagement({ sportId });

  // Derive current and past captains from athletes list
  const derivedCurrentCaptains = athletes
    .flatMap((a: any) => (a.captainHistories ?? []).filter((h: any) => h.isCurrent).map((h: any) => ({
      ...h,
      athleteProfile: { id: a.id, firstName: a.firstName, lastName: a.lastName, profilePhoto: a.profilePhoto },
    })));

  const pastCaptains = athletes
    .flatMap((a: any) => (a.captainHistories ?? []).filter((h: any) => !h.isCurrent).map((h: any) => ({
      ...h,
      athleteProfile: { id: a.id, firstName: a.firstName, lastName: a.lastName, profilePhoto: a.profilePhoto },
    })));

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading team roster...</p>
      </div>
    );
  }

  if (profile && profile.verificationStatus !== 'approved') {
    return (
      <div className="max-w-md mx-auto my-12">
        <Card className="rounded-2xl border-slate-200 shadow-xs bg-white text-center">
          <CardContent className="p-8">
            <h2 className="text-lg font-bold text-[#002147] mb-2">Access Pending</h2>
            <p className="text-xs text-slate-500">
              Your coaching credentials are being verified by university sports administrators.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <CoachRosterHeader
        totalAthletes={athletes.length}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        filterStatus={filterStatus}
        onFilterStatusChange={setFilterStatus}
      />

      {/* Captain management section */}
      {sportId && (
        <CaptainRosterSection
          currentCaptains={derivedCurrentCaptains.length > 0 ? derivedCurrentCaptains : currentCaptains}
          pastCaptains={pastCaptains}
          loading={captainLoading && derivedCurrentCaptains.length === 0}
          canManage={!profile?.isCaptainView} // Only coaches can manage captains
          onRevoke={revokeCapt}
          revoking={captainSubmitting}
          actionError={captainError}
        />
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {filteredAthletes.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs italic">
            No student athletes matching filter criteria.
          </div>
        ) : (
          <AthleteRosterTable athletes={filteredAthletes} setAthletes={setAthletes} />
        )}
      </div>
    </div>
  );
};
