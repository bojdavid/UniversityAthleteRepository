import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { Layers, Award, Clock } from 'lucide-react';

interface CoachCompetitionsMetricsProps {
  criteriaCount: number;
  pendingAchievementsCount: number;
  pendingCompetitionsCount: number;
}

export const CoachCompetitionsMetrics: React.FC<CoachCompetitionsMetricsProps> = ({
  criteriaCount,
  pendingAchievementsCount,
  pendingCompetitionsCount,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Tournament Options</span>
            <span className="text-2xl font-extrabold text-[#002147]">{criteriaCount}</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Reference criteria catalog</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#002147] flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Pending Achievements</span>
            <span className="text-2xl font-extrabold text-amber-600">{pendingAchievementsCount}</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Medal & award submissions</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-slate-200 shadow-xs bg-white">
        <CardContent className="p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Pending Records</span>
            <span className="text-2xl font-extrabold text-[#002147]">{pendingCompetitionsCount}</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Participation verifications</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
