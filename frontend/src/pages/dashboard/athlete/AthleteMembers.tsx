import * as React from 'react';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { Users } from 'lucide-react';
import { useAthleteMembers } from '../../../lib/hooks/teams/useAthleteMembers';
import { AthleteSquadRosterTable } from '../../../lib/components/athlete/AthleteSquadRosterTable';

export const AthleteMembers: React.FC = () => {
  const {
    profile,
    profileLoading,
    selectedSportId,
    setSelectedSportId,
    members,
    loadingMembers,
  } = useAthleteMembers();

  if (profileLoading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading sports squad...</p>
      </div>
    );
  }

  if (!profile?.sports || profile.sports.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">Varsity Squad & Teammates</h1>
          <p className="text-slate-500 text-sm mt-1">View teammates and coaching personnel across your sporting codes.</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#002147]">No Varsity Squad Found</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
            You are not currently enrolled in any varsity sporting codes. Contact your head coach or athletic administrator to join a team roster.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
          <Users className="w-3.5 h-3.5" />
          Teammates & Varsity Roster
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
          Sports Squad & Teammates
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Discover student-athletes, captains, and coaching personnel in your sporting divisions.
        </p>
      </div>

      {/* Sport Selector Tabs */}
      {profile.sports.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {profile.sports.map((sportItem: any) => {
            const isSelected = selectedSportId === sportItem.id;
            return (
              <button
                key={sportItem.id}
                onClick={() => setSelectedSportId(sportItem.id)}
                className={`px-4 py-2 text-xs font-bold transition-all rounded-xl border shrink-0 ${
                  isSelected
                    ? 'bg-[#002147] text-white border-[#002147] shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {sportItem.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Members Table */}
      {loadingMembers ? (
        <div className="flex justify-center items-center py-16">
          <Spinner />
        </div>
      ) : members.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
          <p className="text-xs text-slate-400 italic">No registered teammates found for this sport division.</p>
        </div>
      ) : (
        <AthleteSquadRosterTable members={members} myProfileId={profile?.id} />
      )}
    </div>
  );
};
