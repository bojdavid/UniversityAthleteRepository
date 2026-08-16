import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../lib/components/shared/Button';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { AthleteProfileSummary } from '../../../lib/components/athlete/AthleteProfileSummary';
import { AthleteDashboardStats } from '../../../lib/components/athlete/AthleteDashboardStats';
import { AthleteTeams } from '../../../lib/components/athlete/AthleteTeams';
import { useAthleteDashboard } from '../../../lib/hooks/athletes/useAthleteDashboard';

export const AthleteDashboardHome: React.FC = () => {
  const { user, profile, pendingFormsCount, loading } = useAthleteDashboard();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-s4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-display font-bold text-primary">Athlete Dashboard</h1>
          <p className="text-on-surface-muted mt-1">
            Welcome back, {profile ? `${profile.firstName} ${profile.lastName}` : user?.email}
          </p>
        </div>
        <div className="flex gap-3">
          <Link to={`/athlete/${user?.athleteProfileId}`}>
            <Button variant="secondary" className="border-border">View Public Profile</Button>
          </Link>
          <Link to="/dashboard/profile/athlete/edit">
            <Button>Edit Profile</Button>
          </Link>
        </div>
      </div>

      <AthleteProfileSummary profile={profile} />
      <AthleteDashboardStats profile={profile} pendingFormsCount={pendingFormsCount} />
      <AthleteTeams sports={profile?.sports || []} />
    </div>
  );
};
