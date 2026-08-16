import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Button } from '../shared/Button';
import { Users, FileText, ArrowRight, ShieldCheck, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CoachDashboardStatsProps {
  athletes: any[];
  forms?: any[];
}

export const CoachDashboardStats: React.FC<CoachDashboardStatsProps> = ({ athletes, forms = [] }) => {
  const activeForms = forms.filter(f => f.status === 'PUBLISHED');
  const pendingAthletes = athletes.filter(a => a.verificationStatus !== 'approved');

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Active Squad Roster */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Squad Roster</span>
            <div className="w-8 h-8 rounded-lg bg-[#002147]/10 text-[#002147] flex items-center justify-center">
              <Users className="w-4 h-4 text-[#002147]" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <p className="text-2xl sm:text-3xl font-extrabold text-[#002147]">{athletes.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">Student athletes enrolled on your team</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/roster" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
              <span>Manage Team Roster</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Tournaments & Honors */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Tournaments & Criteria</span>
            <div className="w-8 h-8 rounded-lg bg-[#002147] text-[#FFD700] flex items-center justify-center">
              <Trophy className="w-4 h-4 text-[#FFD700]" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <p className="text-2xl sm:text-3xl font-extrabold text-[#002147]">Tournaments</p>
          <p className="text-[11px] text-slate-500 mt-1">Configure criteria & verify athlete honors</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/competitions" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
              <span>Open Tournament Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Published Forms */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Registration Forms</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#002147] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <p className="text-2xl sm:text-3xl font-extrabold text-[#002147]">{activeForms.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">Active clearance & registration forms</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/forms" className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1">
              <span>View All Forms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Pending Verifications */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-4 sm:p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Pending Approvals</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 pt-3">
          <p className="text-2xl sm:text-3xl font-extrabold text-amber-600">{pendingAthletes.length}</p>
          <p className="text-[11px] text-slate-500 mt-1">Athletes awaiting coach verification</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/registrations">
              <Button variant="outline" size="sm" className="w-full text-xs font-bold">
                Review Clearances
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
