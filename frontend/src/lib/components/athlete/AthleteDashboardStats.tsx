import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Trophy, FileText, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AthleteDashboardStatsProps {
  profile: any;
  pendingFormsCount?: number;
}

export const AthleteDashboardStats: React.FC<AthleteDashboardStatsProps> = ({ profile, pendingFormsCount = 0 }) => {
  const isVerified = profile?.verificationStatus === 'approved' || profile?.verificationStatus === 'verified';
  const achievementsCount = profile?.achievements?.length || 0;
  const competitionsCount = profile?.competitions?.length || 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Active Sports & Teams */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Varsity Sports</span>
            <div className="w-8 h-8 rounded-lg bg-[#002147]/10 text-[#002147] flex items-center justify-center">
              <Trophy className="w-4 h-4 text-[#705D00]" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <p className="text-2xl sm:text-3xl font-extrabold text-[#002147]">
            {profile?.sports?.length || 0}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Active sporting rosters assigned</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/members" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
              <span>View Sports & Teammates</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Competitions & Honors */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Honors & Medals</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-4 h-4 text-amber-600" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <p className="text-2xl sm:text-3xl font-extrabold text-amber-600">
            {achievementsCount}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">{competitionsCount} competitions logged</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/competitions" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
              <span>Log Medals & Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Pending Forms Widget */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Clearances</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#002147] flex items-center justify-center">
              <FileText className="w-4 h-4 text-[#002147]" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-800">{pendingFormsCount}</p>
          <p className="text-[11px] text-slate-500 mt-1">Forms awaiting athlete completion</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/forms" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
              <span>Review & Fill Forms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Verification Status */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Registry Status</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <div className="flex items-center gap-2">
            <span className={`inline-block w-2.5 h-2.5 rounded-full ${isVerified ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            <p className={`text-base sm:text-lg font-extrabold ${isVerified ? 'text-emerald-700' : 'text-amber-700'}`}>
              {isVerified ? 'Verified Athlete' : 'Pending Review'}
            </p>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            {isVerified 
              ? 'Your profile is active on the public directory.' 
              : 'Coaches are reviewing your profile.'}
          </p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/profile/athlete/edit" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
              <span>Update Profile Data</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
