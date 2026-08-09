import * as React from 'react';
import { useAuthStore } from '../../../lib/stores/authStore';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/common/Button';
import { apiClient } from '../../../lib/api/client';
import { Spinner } from '../../../components/common/Spinner';
import { AthleteProfileSummary } from '../../../components/athlete/AthleteProfileSummary';
import { AthleteDashboardStats } from '../../../components/athlete/AthleteDashboardStats';
import { AthleteTeams } from '../../../components/athlete/AthleteTeams';

export const AthleteDashboardHome: React.FC = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.athleteProfileId) {
        setLoading(false);
        return;
      }
      try {
        const res = await apiClient.get(`/athletes/${user.athleteProfileId}`);
        setProfile(res.data);
      } catch (e) {
        console.error("Failed to fetch athlete profile", e);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user?.athleteProfileId]);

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
      <AthleteDashboardStats profile={profile} />
      <AthleteTeams sports={profile?.sports || []} />
    </div>
  );
};

