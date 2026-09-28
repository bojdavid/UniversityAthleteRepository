import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Users, ShieldCheck, Trophy, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminDashboardStatsProps {
  totalUsers: number;
  totalSports: number;
}

export const AdminDashboardStats: React.FC<AdminDashboardStatsProps> = ({ totalUsers, totalSports }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {/* Total Athletes / Users */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Platform Registry</span>
            <div className="w-8 h-8 rounded-lg bg-[#002147]/10 text-[#002147] flex items-center justify-center">
              <Users className="w-4 h-4 text-[#002147]" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 pt-3">
          <p className="text-3xl font-extrabold text-[#002147]">{totalUsers}</p>
          <p className="text-xs text-slate-500 mt-1">Total registered accounts</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/users" className="text-xs font-bold text-[#002147] hover:underline">
              Manage Users →
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Active Sports Divisions */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Sport Divisions</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#002147] flex items-center justify-center">
              <Trophy className="w-4 h-4 text-[#705D00]" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 pt-3">
          <p className="text-3xl font-extrabold text-[#002147]">{totalSports}</p>
          <p className="text-xs text-slate-500 mt-1">Varsity sports & teams catalog</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/sports" className="text-xs font-bold text-[#002147] hover:underline">
              Configure Sports →
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* System Clearance Health */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Institutional Compliance</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 pt-3">
          <p className="text-3xl font-extrabold text-emerald-600">100%</p>
          <p className="text-xs text-slate-500 mt-1">All audit trails active</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/audit" className="text-xs font-bold text-emerald-700 hover:underline">
              System Audit Logs →
            </Link>
          </div>
        </CardContent>
      </Card>
      
      {/* Pending Reviews */}
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white flex flex-col justify-between">
        <CardHeader className="pb-2 p-5 border-b border-slate-100">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
            <span>Oversight Queue</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 pt-3">
          <p className="text-3xl font-extrabold text-amber-600">Live</p>
          <p className="text-xs text-slate-500 mt-1">Instant clearance approvals</p>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link to="/dashboard/users" className="text-xs font-bold text-amber-700 hover:underline">
              Review Pipeline →
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

