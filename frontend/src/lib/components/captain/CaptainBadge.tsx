import * as React from 'react';
import { Shield } from 'lucide-react';

interface CaptainBadgeProps {
  sportName?: string;
  size?: 'sm' | 'md';
}

export const CaptainBadge: React.FC<CaptainBadgeProps> = ({ sportName, size = 'sm' }) => {
  const isSm = size === 'sm';
  return (
    <span
      className={`inline-flex items-center gap-1 font-extrabold rounded-full bg-[#002147] text-[#FFD700] border border-[#FFD700]/30 shadow-xs ${
        isSm ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
      }`}
    >
      <Shield className={isSm ? 'w-3 h-3 text-[#FFD700]' : 'w-3.5 h-3.5 text-[#FFD700]'} />
      <span>{sportName ? `${sportName} Captain` : 'Team Captain'}</span>
    </span>
  );
};
