import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { GraduationCap, Users, Calendar, ShieldCheck } from 'lucide-react';
import { Badge } from '../shared/Badge';

interface AthleteProfileSummaryProps {
  profile: any;
}

export const AthleteProfileSummary: React.FC<AthleteProfileSummaryProps> = ({ profile }) => {
  if (!profile) return null;

  const isVerified = profile.verificationStatus === 'approved' || profile.verificationStatus === 'verified';
  const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'Student Athlete';

  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
      <div className="h-24 bg-gradient-to-r from-[#002147] to-[#001733] relative p-4 flex items-center justify-between">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:12px_12px]" />
        <div className="relative z-10 text-xs font-bold text-[#FFD700] uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          <span>Student-Athlete Portal</span>
        </div>
        <div className="relative z-10">
          {isVerified ? (
            <Badge variant="verified" className="shadow-xs font-bold text-xs">
              Verified Athlete
            </Badge>
          ) : (
            <Badge variant="pending" className="shadow-xs font-bold text-xs">
              Verification Pending
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="px-6 pb-6 pt-0 relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-10 mb-5">
          <div className="w-20 h-20 rounded-2xl border-4 border-white bg-[#002147] text-white flex items-center justify-center font-extrabold text-2xl shadow-md overflow-hidden shrink-0">
            {profile.profilePhoto || profile.profileImageUrl ? (
              <img src={profile.profilePhoto || profile.profileImageUrl} alt={fullName} className="w-full h-full object-cover" />
            ) : (
              fullName.charAt(0)
            )}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#002147] leading-tight">{fullName}</h2>
            <p className="text-xs font-semibold text-slate-500 font-mono mt-0.5">
              Matric: #{profile.matricNumber || 'Pending'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-4 h-4 text-[#002147] shrink-0" />
            <div className="min-w-0">
              <span className="text-slate-400 block text-[10px] font-bold uppercase">Faculty</span>
              <span className="font-semibold text-slate-800 truncate block">{profile.faculty?.name || profile.faculty || 'Unassigned'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-4 h-4 text-[#002147] shrink-0" />
            <div className="min-w-0">
              <span className="text-slate-400 block text-[10px] font-bold uppercase">Department</span>
              <span className="font-semibold text-slate-800 truncate block">{profile.department?.name || profile.department || 'General'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Users className="w-4 h-4 text-[#002147] shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px] font-bold uppercase">Level</span>
              <span className="font-semibold text-slate-800">{profile.level ? `${profile.level} Level` : 'Undergraduate'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-[#002147] shrink-0" />
            <div>
              <span className="text-slate-400 block text-[10px] font-bold uppercase">Class</span>
              <span className="font-semibold text-slate-800">{profile.yearOfEntry ? `Class of ${Number(profile.yearOfEntry) + 4}` : 'Active'}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

