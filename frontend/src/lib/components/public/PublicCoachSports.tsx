import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Trophy } from 'lucide-react';
import type { Sport } from '../../types';

interface PublicCoachSportsProps {
  sport?: Sport;
}

export const PublicCoachSports: React.FC<PublicCoachSportsProps> = ({ sport }) => {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
        <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
          <Trophy className="w-5 h-5 text-[#FFD700]" />
          Assigned Varsity Division
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {sport ? (
          <div className="flex items-center gap-4 bg-[#E4F1FF]/60 border border-[#002147]/15 p-4 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-[#002147] text-white flex items-center justify-center font-bold text-lg shadow-xs">
              <Trophy className="w-6 h-6 text-[#FFD700]" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#002147]">{sport.name}</h3>
              <p className="text-xs text-slate-500">{sport.description || 'Varsity athletic code'}</p>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic">No primary sporting code currently assigned.</p>
        )}
      </CardContent>
    </Card>
  );
};

