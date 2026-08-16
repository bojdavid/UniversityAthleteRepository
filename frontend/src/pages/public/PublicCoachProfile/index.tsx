import * as React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../../lib/components/shared/Button';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { useAuthStore } from '../../../lib/stores/authStore';
import { usePublicCoach } from '../../../lib/hooks/coach/usePublicCoach';

import { PublicCoachHeader } from '../../../lib/components/public/PublicCoachHeader';
import { PublicCoachHero } from '../../../lib/components/public/PublicCoachHero';
import { PublicCoachBio } from '../../../lib/components/public/PublicCoachBio';
import { PublicCoachSports } from '../../../lib/components/public/PublicCoachSports';
import { PublicCoachDetails } from '../../../lib/components/public/PublicCoachDetails';

export const PublicCoachProfile: React.FC = () => {
  const { id } = useParams();
  const { token } = useAuthStore();
  const { profile, loading, error } = usePublicCoach(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="text-error">{error || 'Coach not found'}</p>
        <Button onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );
  }

  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <PublicCoachHeader token={token} />

      <main className="flex-1 max-w-max-width w-full mx-auto px-s4 py-s5 flex flex-col gap-s4">
        <div className="flex items-center gap-2 text-sm text-on-surface-muted mb-2">
          <button onClick={() => window.history.back()} className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>

        <PublicCoachHero 
          fullName={fullName}
          gender={profile.gender}
          profilePhoto={profile.profilePhoto}
          verificationStatus={profile.verificationStatus}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-s4">
          <div className="lg:col-span-2 space-y-s4">
            <PublicCoachBio biography={profile.biography} />
            <PublicCoachSports sport={profile.sport} />
          </div>

          <div className="space-y-s4">
            <PublicCoachDetails 
              email={profile.email}
              phoneNumber={profile.phoneNumber}
              socialHandles={profile.socialHandles}
              staffId={profile.staffId}
            />
          </div>
        </div>
      </main>
    </div>
  );
};
