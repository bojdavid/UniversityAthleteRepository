import * as React from 'react';
import { User } from 'lucide-react';
import { Badge } from '../common/Badge';

interface PublicCoachHeroProps {
  fullName: string;
  gender: string;
  profilePhoto?: string;
  verificationStatus?: string;
}

export const PublicCoachHero: React.FC<PublicCoachHeroProps> = ({
  fullName,
  gender,
  profilePhoto,
  verificationStatus,
}) => {
  return (
    <div className="bg-surface rounded-2xl border border-border overflow-hidden relative shadow-sm">
      <div className="h-32 bg-primary/10 w-full absolute top-0 left-0" />
      <div className="relative pt-16 px-s4 pb-s4 sm:px-s6 sm:pb-s6 flex flex-col sm:flex-row items-center sm:items-end gap-s4 sm:gap-s6 mt-8 sm:mt-4">
        <div className="w-32 h-32 rounded-2xl bg-surface border-4 border-surface shadow-md overflow-hidden shrink-0 flex items-center justify-center relative z-10 bg-ui-blue-tint">
          {profilePhoto ? (
            <img src={profilePhoto} alt={fullName} className="w-full h-full object-cover" />
          ) : (
            <User className="w-12 h-12 text-primary opacity-50" />
          )}
        </div>
        
        <div className="flex-1 text-center sm:text-left mb-2 z-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
            <h1 className="text-display font-bold text-primary">{fullName}</h1>
            {verificationStatus === 'approved' && (
              <Badge variant="verified" className="w-fit mx-auto sm:mx-0">Verified Coach</Badge>
            )}
          </div>
          <p className="text-lg text-on-surface-muted capitalize flex items-center justify-center sm:justify-start gap-2">
            {gender || 'Unknown Gender'}
          </p>
        </div>
      </div>
    </div>
  );
};
