import * as React from 'react';
import { Badge } from '../shared/Badge';
import { Trophy, CheckCircle2 } from 'lucide-react';

interface PublicCoachHeroProps {
  fullName: string;
  gender: string;
  profilePhoto?: string;
  verificationStatus?: string;
}

export const PublicCoachHero: React.FC<PublicCoachHeroProps> = ({
  fullName,
  gender,
  profilePhoto,
  verificationStatus,
}) => {
  const isApproved = verificationStatus === 'approved';

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Collegiate Deep Navy Banner */}
      <div className="h-36 sm:h-44 bg-gradient-to-r from-[#002147] via-[#001733] to-[#002147] relative p-6 flex items-start justify-between">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-xs font-bold text-[#FFD700] uppercase tracking-wider">
          <Trophy className="w-3.5 h-3.5" />
          <span>UI Collegiate Coaching Staff</span>
        </div>
        <div className="relative z-10">
          {isApproved ? (
            <Badge variant="verified" className="shadow-xs font-bold text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Verified Head Coach
            </Badge>
          ) : (
            <Badge variant="pending" className="shadow-xs font-bold text-xs">
              Credentials Pending
            </Badge>
          )}
        </div>
      </div>

      {/* Floating Headshot & Info */}
      <div className="px-6 sm:px-8 pb-8 pt-0 relative">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 -mt-16 sm:-mt-20 mb-4">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl border-4 border-white bg-[#002147] text-white flex items-center justify-center font-extrabold text-3xl shadow-xl overflow-hidden shrink-0">
            {profilePhoto ? (
              <img src={profilePhoto} alt={fullName} className="w-full h-full object-cover" />
            ) : (
              fullName.charAt(0).toUpperCase()
            )}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">{fullName}</h1>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-1.5 text-xs text-slate-500">
              <span className="font-semibold text-slate-700 capitalize">{gender || 'Official Coaching Personnel'}</span>
              <span>•</span>
              <span className="font-semibold text-[#002147]">Directorate of University Sports</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

