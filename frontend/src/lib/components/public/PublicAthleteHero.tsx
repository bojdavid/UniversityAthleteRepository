import * as React from 'react';
import { Badge } from '../shared/Badge';
import { Button } from '../shared/Button';
import { ShieldCheck, GraduationCap, User, Calendar, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PublicAthleteHeroProps {
  profile: any;
  fullName: string;
}

export const PublicAthleteHero: React.FC<PublicAthleteHeroProps> = ({ profile, fullName }) => {
  const navigate = useNavigate();
  const isVerified = profile.verificationStatus === 'approved' || profile.verificationStatus === 'verified';
  const facultyName = profile.faculty?.name || profile.faculty || 'Unassigned Faculty';
  const departmentName = profile.department?.name || profile.department || 'General Athletics';
  const matricNo = profile.matricNumber || profile.matricNo || 'Matric Pending';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
      {/* Decorative Collegiate Banner */}
      <div className="h-40 sm:h-48 bg-gradient-to-r from-[#002147] via-[#001733] to-[#002147] relative p-6 flex items-start justify-between">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative z-10 flex items-center gap-2 text-xs font-bold text-[#FFD700] uppercase tracking-wider bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-xs border border-white/10">
          <ShieldCheck className="w-4 h-4" />
          <span>Official Varsity Athlete</span>
        </div>

        <div className="relative z-10">
          {isVerified ? (
            <Badge variant="verified" className="shadow-xs font-bold text-xs px-3 py-1 bg-emerald-500 text-white border-none">
              Verified Profile
            </Badge>
          ) : (
            <Badge variant="pending" className="shadow-xs font-bold text-xs px-3 py-1 bg-amber-500 text-white border-none">
              Pending Verification
            </Badge>
          )}
        </div>
      </div>

      {/* Main Profile Info Section */}
      <div className="px-6 sm:px-8 pb-8 pt-0 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-16 sm:-mt-20 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            {/* Avatar Headshot */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl border-4 border-white bg-[#002147] text-white flex items-center justify-center font-extrabold text-3xl sm:text-4xl shadow-md overflow-hidden shrink-0">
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

            {/* Names & Matric */}
            <div className="pt-2 sm:pt-0">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
                {fullName}
              </h1>
              <p className="text-sm font-semibold text-slate-500 font-mono mt-0.5">
                Matriculation No: #{matricNo}
              </p>
              {profile.sports && profile.sports.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {profile.sports.map((s: any) => (
                    <span 
                      key={s.id || s.name} 
                      className="px-3 py-0.5 rounded-full text-xs font-bold bg-[#E4F1FF] text-[#002147] border border-[#002147]/15"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Coach Contact or Actions */}
          <div className="shrink-0 flex flex-wrap gap-2">
            {profile.sports && profile.sports.filter((s: any) => s.coach).length > 0 ? (
              profile.sports.filter((s: any) => s.coach).map((sport: any) => (
                <Button 
                  key={sport.id} 
                  variant="primary"
                  size="sm"
                  className="font-bold gap-2"
                  onClick={() => navigate(`/coach/${sport.coach.id}`)}
                >
                  <MessageSquare className="w-4 h-4" />
                  Contact {sport.name} Coach
                </Button>
              ))
            ) : null}
          </div>
        </div>

        {/* Academic & Class Meta Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
            <div className="w-9 h-9 rounded-lg bg-[#002147]/10 text-[#002147] flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Academic Division</p>
              <p className="font-bold text-slate-800 text-sm truncate">{facultyName}</p>
              <p className="text-slate-500 text-xs truncate">{departmentName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
            <div className="w-9 h-9 rounded-lg bg-[#002147]/10 text-[#002147] flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Academic Level</p>
              <p className="font-bold text-slate-800 text-sm">{profile.level ? `${profile.level} Level` : 'Undergraduate'}</p>
              <p className="text-slate-500 text-xs">{profile.gender || 'Student Athlete'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
            <div className="w-9 h-9 rounded-lg bg-[#002147]/10 text-[#002147] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Admitted Class</p>
              <p className="font-bold text-slate-800 text-sm">
                {profile.yearOfEntry ? `Class of ${Number(profile.yearOfEntry) + 4}` : 'Active Student'}
              </p>
              <p className="text-slate-500 text-xs">Admitted {profile.yearOfEntry || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

