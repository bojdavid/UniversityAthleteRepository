import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { Trophy, Award, Activity } from 'lucide-react';
import type { AthletePerformanceData } from '../../types';

interface AthleteCompetitionsScorecardProps {
  performance: AthletePerformanceData | null;
  achievementsCount: number;
  competitionsCount: number;
}

export const AthleteCompetitionsScorecard: React.FC<AthleteCompetitionsScorecardProps> = ({
  performance,
  achievementsCount,
  competitionsCount,
}) => {
  const summary = performance?.summary;
  const medals = {
    gold: summary?.goldCount ?? 0,
    silver: summary?.silverCount ?? 0,
    bronze: summary?.bronzeCount ?? 0,
    total: summary?.totalMedals ?? 0,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Medals</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-extrabold text-[#002147]">{medals.total}</span>
              <div className="flex items-center gap-1 text-xs">
                <span className="font-bold text-amber-500">{medals.gold}🥇</span>
                <span className="font-bold text-slate-400">{medals.silver}🥈</span>
                <span className="font-bold text-amber-700">{medals.bronze}🥉</span>
              </div>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Achievements</span>
            <span className="text-2xl font-extrabold text-[#002147]">{achievementsCount}</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Verified honors & awards</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#002147] flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Tournaments</span>
            <span className="text-2xl font-extrabold text-[#002147]">{competitionsCount}</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Competitions participated</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
