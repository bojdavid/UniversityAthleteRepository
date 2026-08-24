import * as React from 'react';
import { Badge } from '../shared/Badge';
import { Button } from '../shared/Button';
import { 
  ShieldCheck, 
  GraduationCap, 
  User, 
  Calendar, 
  MessageSquare, 
  Shield, 
  Sparkles,
  Trophy,
  Share2,
  Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { CaptainHistory } from '../../types';

interface PublicAthleteHeroProps {
  profile: any;
  fullName: string;
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const PublicAthleteHero: React.FC<PublicAthleteHeroProps> = ({ profile, fullName }) => {
  const navigate = useNavigate();
  const [copied, setCopied] = React.useState(false);

  const isVerified = profile.verificationStatus === 'approved' || profile.verificationStatus === 'verified';
  const facultyName = profile.faculty?.name || profile.faculty || 'Unassigned Faculty';
  const departmentName = profile.department?.name || profile.department || 'General Athletics';
  const matricNo = profile.matricNumber || profile.matricNo;

  // Captain histories
  const captainHistories: CaptainHistory[] = profile.captainHistories || [];
  const activeCaptain = captainHistories.find((h) => h.isCurrent);
  const pastCaptains = captainHistories.filter((h) => !h.isCurrent);

  // Sports list
  const sports = profile.sports || [];
  const sportsWithCoaches = sports.filter((s: any) => s.coach);

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm transition-all">
      {/* Decorative Collegiate Hero Banner */}
      <div className="h-44 sm:h-52 bg-gradient-to-r from-[#002147] via-[#001733] to-[#002147] relative p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        {/* Top Header Strip */}
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FFD700] uppercase tracking-wider bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-[#FFD700]" />
            <span>University of Ibadan Athletics</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white/90 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
              title="Share profile link"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Share'}</span>
            </button>

            {isVerified ? (
              <Badge variant="verified" className="shadow-xs font-bold text-xs px-3.5 py-1.5 bg-emerald-500 text-white border-none">
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                Verified Athlete
              </Badge>
            ) : (
              <Badge variant="pending" className="shadow-xs font-bold text-xs px-3.5 py-1.5 bg-amber-500 text-white border-none">
                Pending Clearance
              </Badge>
            )}
          </div>
        </div>

        {/* Active / Past Captaincy Banner inside Banner */}
        {activeCaptain ? (
          <div className="relative z-10 self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#002147]/90 text-[#FFD700] border border-[#FFD700]/50 backdrop-blur-md shadow-md">
            <Shield className="w-4 h-4 text-[#FFD700] shrink-0" />
            <span className="text-xs font-extrabold tracking-wide">
              {activeCaptain.sport?.name ? `${activeCaptain.sport.name} Team Captain` : 'Team Captain'}
              {' '}&middot;{' '}
              <span className="text-white/90 font-semibold font-mono">
                Captain from {formatDate(activeCaptain.startDate)} till present
              </span>
            </span>
          </div>
        ) : pastCaptains.length > 0 ? (
          <div className="relative z-10 self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 text-slate-200 border border-white/15 backdrop-blur-md">
            <Shield className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="text-xs font-bold tracking-wide">
              Ex-Captain &middot; {pastCaptains[0].sport?.name} ({formatDate(pastCaptains[0].startDate)} – {formatDate(pastCaptains[0].endDate)})
            </span>
          </div>
        ) : null}
      </div>

      {/* Main Profile Identity & Bio Section */}
      <div className="px-6 sm:px-8 pb-8 pt-0 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-16 sm:-mt-20 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            {/* Avatar Headshot with gold ring for active captains */}
            <div
              className={`w-28 h-28 sm:w-36 sm:h-36 rounded-3xl border-4 bg-[#002147] text-white flex items-center justify-center font-extrabold text-3xl sm:text-4xl shadow-xl overflow-hidden shrink-0 transition-all ${
                activeCaptain ? 'border-[#FFD700] ring-4 ring-[#FFD700]/20' : 'border-white'
              }`}
            >
              {profile.profilePhoto || profile.profileImageUrl ? (
                <img 
                  src={profile.profilePhoto || profile.profileImageUrl} 
                  alt={fullName} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                fullName.charAt(0).toUpperCase()
              )}
            </div>

            {/* Names, Matriculation & Sport Badges */}
            <div className="pt-2 sm:pt-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
                  {fullName}
                </h1>
                {activeCaptain && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#002147] text-[#FFD700] border border-[#FFD700]/40 shadow-xs">
                    <Shield className="w-3 h-3 text-[#FFD700]" />
                    Captain
                  </span>
                )}
              </div>

              {matricNo ? (
                <p className="text-xs font-semibold text-slate-500 font-mono mt-1">
                  Matriculation No: <span className="text-slate-700 font-bold">#{matricNo}</span>
                </p>
              ) : (
                <p className="text-xs font-semibold text-slate-500 mt-1">
                  Varsity Athlete Profile &middot; UI Sports Directorate
                </p>
              )}

              {sports.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {sports.map((s: any) => (
                    <span 
                      key={s.id || s.name} 
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#E4F1FF] text-[#002147] border border-[#002147]/15 shadow-2xs"
                    >
                      <Trophy className="w-3 h-3 text-[#002147]" />
                      {s.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Coach Contact Actions */}
          <div className="shrink-0 flex flex-wrap gap-2">
            {sportsWithCoaches.length > 0 && sportsWithCoaches.map((sport: any) => (
              <Button 
                key={sport.id} 
                variant="primary"
                size="sm"
                className="font-bold gap-2 text-xs shadow-xs"
                onClick={() => navigate(`/coach/${sport.coach.id}`)}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Contact {sport.name} Coach
              </Button>
            ))}
          </div>
        </div>

        {/* Academic & Class Meta Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-3.5 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#002147]/10 text-[#002147] flex items-center justify-center shrink-0 shadow-2xs">
              <GraduationCap className="w-5 h-5 text-[#002147]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Academic Division</p>
              <p className="font-bold text-slate-800 text-sm truncate">{facultyName}</p>
              <p className="text-slate-500 text-xs truncate mt-0.5">{departmentName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#002147]/10 text-[#002147] flex items-center justify-center shrink-0 shadow-2xs">
              <User className="w-5 h-5 text-[#002147]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Academic Level</p>
              <p className="font-bold text-slate-800 text-sm">
                {profile.level ? `${profile.level} Level` : 'Undergraduate'}
              </p>
              <p className="text-slate-500 text-xs capitalize mt-0.5">{profile.gender || 'Varsity Squad'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-slate-50/90 p-4 rounded-2xl border border-slate-200/70 hover:border-slate-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#002147]/10 text-[#002147] flex items-center justify-center shrink-0 shadow-2xs">
              <Calendar className="w-5 h-5 text-[#002147]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Admitted Class</p>
              <p className="font-bold text-slate-800 text-sm">
                {profile.yearOfEntry ? `Class of ${Number(profile.yearOfEntry) + 4}` : 'Active Student'}
              </p>
              <p className="text-slate-500 text-xs mt-0.5">Admitted {profile.yearOfEntry || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
