import * as React from 'react';
import { Trophy, Award, Medal, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { MedalResultType } from '../../types';

interface MedalBadgeProps {
  result?: MedalResultType | string | null;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const MedalBadge: React.FC<MedalBadgeProps> = ({
  result,
  size = 'md',
  showLabel = true,
  className,
}) => {
  const norm = result?.toLowerCase() || '';

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  if (norm === 'gold') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-extrabold rounded-full bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-200 text-amber-900 border border-amber-300/80 shadow-xs tracking-wide',
          sizeClasses[size],
          className
        )}
      >
        <Trophy className={cn('text-amber-600 shrink-0', iconSizes[size])} />
        {showLabel && <span>Gold Medal</span>}
      </span>
    );
  }

  if (norm === 'silver') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-extrabold rounded-full bg-gradient-to-r from-slate-100 via-slate-200 to-slate-300 text-slate-800 border border-slate-300 shadow-xs tracking-wide',
          sizeClasses[size],
          className
        )}
      >
        <Medal className={cn('text-slate-600 shrink-0', iconSizes[size])} />
        {showLabel && <span>Silver Medal</span>}
      </span>
    );
  }

  if (norm === 'bronze') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-extrabold rounded-full bg-gradient-to-r from-orange-100 via-amber-100 to-orange-200 text-amber-900 border border-orange-300 shadow-xs tracking-wide',
          sizeClasses[size],
          className
        )}
      >
        <Award className={cn('text-amber-700 shrink-0', iconSizes[size])} />
        {showLabel && <span>Bronze Medal</span>}
      </span>
    );
  }

  if (norm === 'participated') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-bold rounded-full bg-blue-50 text-blue-800 border border-blue-200 shadow-xs tracking-wide',
          sizeClasses[size],
          className
        )}
      >
        <CheckCircle2 className={cn('text-blue-600 shrink-0', iconSizes[size])} />
        {showLabel && <span>Participant</span>}
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold rounded-full bg-slate-100 text-slate-700 border border-slate-200',
        sizeClasses[size],
        className
      )}
    >
      <Award className={cn('text-slate-500 shrink-0', iconSizes[size])} />
      {showLabel && <span>{result || 'Award'}</span>}
    </span>
  );
};
