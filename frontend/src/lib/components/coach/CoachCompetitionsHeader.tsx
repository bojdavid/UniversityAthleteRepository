import * as React from 'react';
import { Button } from '../shared/Button';
import { Trophy, Plus, Activity } from 'lucide-react';
import type { Sport } from '../../types';

interface CoachCompetitionsHeaderProps {
  isAdmin: boolean;
  coachSport: Sport | null;
  onOpenDirectLog: (type: 'competition' | 'achievement') => void;
  onOpenCreateCriteria: () => void;
}

export const CoachCompetitionsHeader: React.FC<CoachCompetitionsHeaderProps> = ({
  isAdmin,
  coachSport,
  onOpenDirectLog,
  onOpenCreateCriteria,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#002147] via-[#001733] to-[#002147] p-6 sm:p-8 rounded-3xl text-white shadow-md relative overflow-hidden">
      <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#FFD700]/10 rounded-full blur-2xl pointer-events-none" />
      <div className="relative z-10 space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FFD700] text-xs font-extrabold uppercase tracking-wider backdrop-blur-xs">
          <Trophy className="w-3.5 h-3.5" />
          <span>{isAdmin ? 'Sports Admin Management' : `${coachSport?.name || 'Varsity'} Coach Console`}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Competitions, Criteria & Honors</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
          {isAdmin
            ? 'Configure university-wide tournament criteria across all sports, verify student-athlete entries, and audit awards.'
            : `Manage tournament criteria for ${coachSport?.name || 'your sport'}, authenticate athlete submissions, and record squad honors.`}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 relative z-10">
        <Button
          variant="outline"
          onClick={() => onOpenDirectLog('competition')}
          className="text-xs font-bold bg-white/10 text-white border-white/20 hover:bg-white/20 flex items-center gap-1.5"
        >
          <Activity className="w-4 h-4 text-[#FFD700]" />
          <span>Log Athlete Event</span>
        </Button>
        <Button
          variant="accent"
          onClick={onOpenCreateCriteria}
          className="text-xs font-bold shadow-md hover:shadow-lg transition-shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add Tournament Option</span>
        </Button>
      </div>
    </div>
  );
};
