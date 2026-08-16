import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Trophy, TrendingUp } from 'lucide-react';
import type { AthletePerformanceData, PerformanceGroupItem } from '../../types';

interface AthletePerformanceViewProps {
  performance: AthletePerformanceData | null;
}

export const AthletePerformanceView: React.FC<AthletePerformanceViewProps> = ({ performance }) => {
  if (!performance) {
    return (
      <div className="p-12 text-center text-slate-400 text-xs bg-white rounded-2xl border border-slate-200">
        Performance statistics will generate as you record competitions and achieve verified results.
      </div>
    );
  }

  const summary = performance.summary || {
    goldCount: 0,
    silverCount: 0,
    bronzeCount: 0,
    totalCompetitions: 0,
    totalApprovedAchievements: 0,
  };
  const progressionByYear: PerformanceGroupItem[] = performance.byYear || [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
          <CardContent className="p-5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Medal Breakdown</span>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-700">🥇 Gold Medals</span>
                <span className="font-extrabold text-[#002147]">{summary.goldCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-700">🥈 Silver Medals</span>
                <span className="font-extrabold text-[#002147]">{summary.silverCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-700">🥉 Bronze Medals</span>
                <span className="font-extrabold text-[#002147]">{summary.bronzeCount}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
          <CardContent className="p-5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Competition Activity</span>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Events Participated</span>
                <span className="font-extrabold text-[#002147]">{summary.totalCompetitions}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Verified Achievements</span>
                <span className="font-extrabold text-[#002147]">{summary.totalApprovedAchievements}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
          <CardContent className="p-5">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Varsity Standing</span>
            <div className="mt-3 text-xs text-slate-600 space-y-1">
              <p className="font-bold text-emerald-700 flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" />
                Active Varsity Contender
              </p>
              <p className="text-[11px] text-slate-400">All submitted records undergo verification by head coaches.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {progressionByYear && progressionByYear.length > 0 && (
        <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
          <CardHeader className="border-b border-slate-100 p-5 flex flex-row items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#002147]" />
            <CardTitle className="text-sm font-extrabold text-[#002147]">Season Progression</CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {progressionByYear.map((yr: PerformanceGroupItem) => (
                <div key={yr.year || yr.name} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 text-center">
                  <span className="text-xs font-mono font-bold text-slate-400 block">{yr.year || yr.name}</span>
                  <span className="text-lg font-extrabold text-[#002147] mt-0.5 block">{yr.count} Events</span>
                  <span className="text-[11px] font-semibold text-amber-600">
                    {yr.gold + yr.silver + yr.bronze} Medals
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
