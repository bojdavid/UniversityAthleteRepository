import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { Trophy } from 'lucide-react';
import { Badge } from '../shared/Badge';

interface CoachProfileCardProps {
  profile: any;
  sport: any;
}

export const CoachProfileCard: React.FC<CoachProfileCardProps> = ({ profile, sport }) => {
  if (!profile) return null;

  const isVerified = profile.verificationStatus === 'approved';
  const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'Head Coach';

  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs bg-white overflow-hidden">
      <div className="h-24 bg-gradient-to-r from-[#002147] via-[#001733] to-[#002147] relative p-4 flex items-center justify-between">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:12px_12px]" />
        <div className="relative z-10 text-xs font-bold text-[#FFD700] uppercase tracking-wider flex items-center gap-2">
          <Trophy className="w-4 h-4" />
          <span>Varsity Coaching Directorate</span>
        </div>
        <div className="relative z-10">
          {isVerified ? (
            <Badge variant="verified" className="shadow-xs font-bold text-xs">
              Official Head Coach
            </Badge>
          ) : (
            <Badge variant="pending" className="shadow-xs font-bold text-xs">
              Verification Pending
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="px-6 pb-6 pt-0 relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-10 mb-4">
          <div className="w-20 h-20 rounded-2xl border-4 border-white bg-[#002147] text-white flex items-center justify-center font-extrabold text-2xl shadow-md overflow-hidden shrink-0">
            {profile.profilePhoto || profile.profileImageUrl ? (
              <img src={profile.profilePhoto || profile.profileImageUrl} alt={fullName} className="w-full h-full object-cover" />
            ) : (
              fullName.charAt(0)
            )}
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#002147] leading-tight">{fullName}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Assigned Division:</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E4F1FF] text-[#002147] border border-[#002147]/15">
                {sport ? sport.name : 'All Divisions'}
              </span>
            </div>
          </div>
        </div>

        {profile.biography && (
          <p className="mt-3 text-xs text-slate-600 line-clamp-2 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
            {profile.biography}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

