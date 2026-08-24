import * as React from 'react';
import { Badge } from '../shared/Badge';
import { ShieldCheck, Shield } from 'lucide-react';
import type { CaptainHistory } from '../../types';

interface CoachAthleteProfileHeaderProps {
  profile: any;
}

function formatDate(iso: string | null | undefined) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Returns the most recent active captaincy record across all sports, or null */
function getActiveCaptainHistory(captainHistories?: CaptainHistory[]) {
  if (!captainHistories || captainHistories.length === 0) return null;
  return captainHistories.find((h) => h.isCurrent) ?? null;
}

/** Returns past captaincy records (up to 2 most recent) */
function getPastCaptainHistories(captainHistories?: CaptainHistory[]) {
  if (!captainHistories) return [];
  return captainHistories.filter((h) => !h.isCurrent).slice(0, 2);
}

export const CoachAthleteProfileHeader: React.FC<CoachAthleteProfileHeaderProps> = ({ profile }) => {
  const isVerified = profile.verificationStatus === 'approved' || profile.verificationStatus === 'verified';
  const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'Student Athlete';
  const facultyName = profile.faculty?.name || profile.faculty || 'Unassigned';
  const departmentName = profile.department?.name || profile.department || 'General Athletics';

  const activeCaptain = getActiveCaptainHistory(profile.captainHistories);
  const pastCaptaincies = getPastCaptainHistories(profile.captainHistories);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="h-32 bg-[#E4F1FF] relative p-6 flex items-start justify-between">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#002147_1px,transparent_1px)] [background-size:14px_14px]" />
        <div className="relative z-10">
          <span className="text-xs font-mono font-bold text-[#002147] bg-white/80 px-2.5 py-1 rounded-md border border-[#002147]/10">
            #{profile.matricNumber || profile.matricNo || 'Matric Pending'}
          </span>
        </div>
        <div className="relative z-10">
          {isVerified ? (
            <Badge variant="verified" className="shadow-xs font-bold text-xs">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" />
              Verified Varsity Athlete
            </Badge>
          ) : (
            <Badge variant="pending" className="shadow-xs font-bold text-xs">
              Clearance Pending Review
            </Badge>
          )}
        </div>
      </div>

      <div className="px-6 sm:px-8 pb-8 pt-0 relative">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 -mt-12 mb-6">
          {/* Avatar — gold ring when current captain */}
          <div
            className={`w-24 h-24 rounded-2xl border-4 bg-[#002147] text-white flex items-center justify-center font-extrabold text-2xl shadow-md overflow-hidden shrink-0 transition-all ${
              activeCaptain ? 'border-[#FFD700]' : 'border-white'
            }`}
          >
            {profile.profilePhoto || profile.profileImageUrl ? (
              <img src={profile.profilePhoto || profile.profileImageUrl} alt={fullName} className="w-full h-full object-cover" />
            ) : (
              fullName.charAt(0).toUpperCase()
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-extrabold text-[#002147]">{fullName}</h1>
            <p className="text-xs font-semibold text-slate-500 mt-1">
              {facultyName} • {departmentName} {profile.level ? `(${profile.level}L)` : ''}
            </p>

            {/* Captain status */}
            {activeCaptain && (
              <div className="inline-flex items-center gap-1.5 mt-2 text-xs font-bold text-[#002147] bg-[#FFD700]/20 border border-[#FFD700]/50 px-3 py-1 rounded-full">
                <Shield className="w-3.5 h-3.5 text-[#FFD700]" />
                <span>
                  {activeCaptain.sport?.name ?? 'Sport'} Captain
                  {' '}· since {formatDate(activeCaptain.startDate)}
                </span>
              </div>
            )}

            {/* Past captaincies */}
            {!activeCaptain && pastCaptaincies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {pastCaptaincies.map((past) => (
                  <span
                    key={past.id}
                    className="text-[11px] text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full"
                  >
                    Ex-Captain · {past.sport?.name} · {formatDate(past.startDate)} – {formatDate(past.endDate)}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
            <span className="font-bold text-[#002147] uppercase tracking-wider block text-[10px]">Academic Standing</span>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Faculty</span>
              <span className="font-semibold text-slate-800">{facultyName}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Department</span>
              <span className="font-semibold text-slate-800">{departmentName}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500 font-medium">Academic Level</span>
              <span className="font-semibold text-slate-800">{profile.level ? `${profile.level} Level` : 'N/A'}</span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
            <span className="font-bold text-[#002147] uppercase tracking-wider block text-[10px]">Contact & Bio</span>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Direct Phone</span>
              <span className="font-semibold text-slate-800">{profile.phoneNumber || 'N/A'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500 font-medium">Gender</span>
              <span className="font-semibold text-slate-800 capitalize">{profile.gender || 'N/A'}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500 font-medium">Clearance Status</span>
              <span className={`font-bold ${isVerified ? 'text-emerald-700' : 'text-amber-700'}`}>
                {isVerified ? 'Cleared for Competition' : 'Action Required'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
