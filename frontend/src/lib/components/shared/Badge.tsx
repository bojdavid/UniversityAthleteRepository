import * as React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'verified' | 'pending' | 'rejected' | 'outline' | 'navy' | 'gold' | 'sport' | 'active' | 'suspended' | 'graduated';
}

const variantClasses = {
  default: 'bg-slate-100 text-slate-700 border border-slate-200',
  verified: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
  active: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
  pending: 'bg-amber-50 text-amber-700 border border-amber-200/80',
  rejected: 'bg-rose-50 text-rose-700 border border-rose-200/80',
  suspended: 'bg-rose-50 text-rose-700 border border-rose-200/80',
  graduated: 'bg-blue-50 text-blue-700 border border-blue-200/80',
  navy: 'bg-[#002147]/10 text-[#002147] border border-[#002147]/20 font-medium',
  gold: 'bg-[#FFD700]/20 text-[#705D00] border border-[#FFD700]/40 font-semibold',
  sport: 'bg-[#E4F1FF] text-[#002147] border border-[#002147]/15 font-medium',
  outline: 'bg-transparent text-slate-700 border border-slate-300',
};

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          variantClasses[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';
