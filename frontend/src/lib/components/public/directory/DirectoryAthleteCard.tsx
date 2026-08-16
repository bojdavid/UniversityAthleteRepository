import * as React from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../../shared/Badge';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface DirectoryAthleteCardProps {
  athlete: any;
}

export const DirectoryAthleteCard: React.FC<DirectoryAthleteCardProps> = ({ athlete }) => {
  const isVerified = athlete.verificationStatus === 'approved' || athlete.verificationStatus === 'verified';
  const fullName = `${athlete.firstName || ''} ${athlete.lastName || ''}`.trim() || 'Student Athlete';
  const matricNo = athlete.matricNumber || athlete.matricNo || 'Matric Pending';

  const getFacultyName = (f: any): string => {
    if (!f) return '';
    if (typeof f === 'string') return f;
    if (typeof f === 'object' && f.name) return f.name;
    return '';
  };

  const getDepartmentName = (d: any): string => {
    if (!d) return '';
    if (typeof d === 'string') return d;
    if (typeof d === 'object' && d.name) return d.name;
    return '';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#002147]/40 transition-all flex flex-col justify-between group">
      <div>
        <div className="h-28 bg-[#E4F1FF] relative p-4 flex items-start justify-end">
          <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#002147_1px,transparent_1px)] [background-size:12px_12px]" />
          <div className="relative z-10">
            {isVerified ? (
              <Badge variant="verified" className="shadow-xs font-bold text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                Verified Athlete
              </Badge>
            ) : (
              <Badge variant="pending" className="shadow-xs font-bold text-[11px]">
                Pending Verification
              </Badge>
            )}
          </div>
        </div>

        <div className="px-6 pb-4 pt-12 relative">
          <div className="w-20 h-20 rounded-full border-4 border-white object-cover absolute -top-10 left-6 shadow-md bg-[#002147] text-white flex items-center justify-center font-extrabold text-xl overflow-hidden">
            {athlete.profilePhoto || athlete.profileImageUrl ? (
              <img
                src={athlete.profilePhoto || athlete.profileImageUrl}
                alt={fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              fullName.charAt(0).toUpperCase()
            )}
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-extrabold text-[#002147] group-hover:text-blue-900 transition-colors">
              {fullName}
            </h3>
            <p className="text-xs font-semibold text-slate-500 font-mono mt-0.5">#{matricNo}</p>
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-medium">Faculty:</span>
              <span className="font-semibold text-slate-700 truncate max-w-[170px]">
                {getFacultyName(athlete.faculty) || 'Unassigned'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-medium">Department:</span>
              <span className="font-semibold text-slate-700 truncate max-w-[170px]">
                {getDepartmentName(athlete.department) || 'General'}
              </span>
            </div>
            {athlete.level && (
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Level:</span>
                <span className="font-semibold text-slate-700">{athlete.level}L</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {athlete.sports && athlete.sports.length > 0 ? (
              athlete.sports.map((sport: any) => (
                <span
                  key={sport.id || sport.name}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E4F1FF] text-[#002147] border border-[#002147]/15"
                >
                  {sport.name}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">No varsity sports assigned</span>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 py-3.5 bg-slate-50/70 border-t border-slate-100">
        <Link
          to={`/athlete/${athlete.id}`}
          className="w-full flex items-center justify-between text-xs font-bold text-[#002147] hover:text-blue-900 transition-colors py-1"
        >
          <span>View Full Profile</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#FFD700]" />
        </Link>
      </div>
    </div>
  );
};
