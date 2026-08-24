import * as React from 'react';
import { Shield, Loader2, UserMinus } from 'lucide-react';
import { Button } from '../shared/Button';
import type { CaptainHistory } from '../../types';

interface CaptainRosterSectionProps {
  currentCaptains: CaptainHistory[];
  pastCaptains?: CaptainHistory[];
  loading?: boolean;
  canManage?: boolean;
  onRevoke?: (athleteProfileId: string) => Promise<void>;
  revoking?: boolean;
  actionError?: string | null;
}

function formatDate(iso: string | null | undefined) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const CaptainRosterSection: React.FC<CaptainRosterSectionProps> = ({
  currentCaptains,
  pastCaptains = [],
  loading = false,
  canManage = false,
  onRevoke,
  revoking = false,
  actionError,
}) => {
  const [revokingId, setRevokingId] = React.useState<string | null>(null);

  const handleRevoke = async (athleteId: string) => {
    if (!onRevoke) return;
    setRevokingId(athleteId);
    try {
      await onRevoke(athleteId);
    } finally {
      setRevokingId(null);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center gap-3 text-slate-400">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-xs font-semibold">Loading captains…</span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100">
        <Shield className="w-4 h-4 text-[#FFD700]" />
        <h3 className="text-sm font-extrabold text-[#002147]">Team Captains</h3>
        {currentCaptains.length > 0 && (
          <span className="ml-auto text-[10px] font-bold bg-[#002147]/10 text-[#002147] px-2 py-0.5 rounded-full">
            {currentCaptains.length} / 2 active
          </span>
        )}
      </div>

      <div className="divide-y divide-slate-100">
        {/* Current captains */}
        {currentCaptains.length === 0 ? (
          <p className="px-5 py-5 text-xs italic text-slate-400">
            No captains have been assigned to this sport yet.
          </p>
        ) : (
          currentCaptains.map((captain) => {
            const profile = captain.athleteProfile;
            if (!profile) return null;
            const name = `${profile.firstName} ${profile.lastName}`.trim();
            const isRevoking = revokingId === profile.id;

            return (
              <div key={captain.id} className="flex items-center gap-4 px-5 py-4">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-sm overflow-hidden shrink-0 ring-2 ring-[#FFD700]/60">
                  {profile.profilePhoto || profile.profileImageUrl ? (
                    <img src={profile.profilePhoto ?? profile.profileImageUrl} alt={name} className="w-full h-full object-cover" />
                  ) : (
                    name.charAt(0).toUpperCase()
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm text-[#002147] truncate">{name}</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#002147] text-[#FFD700] border border-[#FFD700]/30">
                      <Shield className="w-2.5 h-2.5" /> Captain
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Captain since {formatDate(captain.startDate)}
                  </p>
                </div>

                {/* Revoke action */}
                {canManage && onRevoke && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRevoke(profile.id)}
                    disabled={isRevoking || revoking}
                    className="text-xs font-bold text-rose-600 border-rose-200 hover:bg-rose-50 shrink-0"
                  >
                    {isRevoking ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <>
                        <UserMinus className="w-3.5 h-3.5 mr-1" />
                        Revoke
                      </>
                    )}
                  </Button>
                )}
              </div>
            );
          })
        )}

        {/* Past captains */}
        {pastCaptains.length > 0 && (
          <>
            <div className="px-5 py-2.5 bg-slate-50">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Former Captains</span>
            </div>
            {pastCaptains.slice(0, 3).map((captain) => {
              const profile = captain.athleteProfile;
              if (!profile) return null;
              const name = `${profile.firstName} ${profile.lastName}`.trim();

              return (
                <div key={captain.id} className="flex items-center gap-4 px-5 py-3 opacity-60">
                  <div className="w-8 h-8 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center font-bold text-xs overflow-hidden shrink-0">
                    {profile.profilePhoto || profile.profileImageUrl ? (
                      <img src={profile.profilePhoto ?? profile.profileImageUrl} alt={name} className="w-full h-full object-cover" />
                    ) : (
                      name.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-semibold text-xs text-slate-600 truncate block">{name}</span>
                    <span className="text-[10px] text-slate-400">
                      Ex-Captain · {formatDate(captain.startDate)} – {formatDate(captain.endDate)}
                    </span>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

      {/* Action error */}
      {actionError && (
        <div className="px-5 py-3 border-t border-rose-100 bg-rose-50 text-xs font-semibold text-rose-600">
          {actionError}
        </div>
      )}
    </div>
  );
};
