import * as React from 'react';
import { ShieldCheck, Clock, RefreshCw, XCircle } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { ReviewStatusType } from '../../types';

interface ReviewStatusBadgeProps {
  status?: ReviewStatusType | string;
  className?: string;
  size?: 'sm' | 'md';
}

export const ReviewStatusBadge: React.FC<ReviewStatusBadgeProps> = ({
  status = 'pending',
  className,
  size = 'md',
}) => {
  const norm = status?.toLowerCase() || 'pending';

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
  };

  if (norm === 'approved' || norm === 'verified') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-bold rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-2xs tracking-wide',
          sizeClasses[size],
          className
        )}
      >
        <ShieldCheck className={cn('text-emerald-600 shrink-0', iconSizes[size])} />
        <span>Verified / Approved</span>
      </span>
    );
  }

  if (norm === 'returned_for_correction') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-bold rounded-full bg-blue-50 text-blue-800 border border-blue-200 shadow-2xs tracking-wide',
          sizeClasses[size],
          className
        )}
      >
        <RefreshCw className={cn('text-blue-600 shrink-0', iconSizes[size])} />
        <span>Correction Needed</span>
      </span>
    );
  }

  if (norm === 'rejected') {
    return (
      <span
        className={cn(
          'inline-flex items-center font-bold rounded-full bg-rose-50 text-rose-800 border border-rose-200 shadow-2xs tracking-wide',
          sizeClasses[size],
          className
        )}
      >
        <XCircle className={cn('text-rose-600 shrink-0', iconSizes[size])} />
        <span>Rejected</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center font-bold rounded-full bg-amber-50 text-amber-800 border border-amber-200 shadow-2xs tracking-wide',
        sizeClasses[size],
        className
      )}
    >
      <Clock className={cn('text-amber-600 shrink-0', iconSizes[size])} />
      <span>Pending Verification</span>
    </span>
  );
};
