import * as React from 'react';
import { useAuthStore } from '../../../lib/stores/authStore';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/common/Button';
import { apiClient } from '../../../lib/api/client';
import { Spinner } from '../../../components/common/Spinner';
import { CoachProfileCard } from '../../../components/coach/CoachProfileCard';
import { CoachDashboardStats } from '../../../components/coach/CoachDashboardStats';
import { Card, CardContent } from '../../../components/common/Card';
import { AlertCircle } from 'lucide-react';

export const CoachDashboardHome: React.FC = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = React.useState<any>(null);
  const [sport, setSport] = React.useState<any>(null);
  const [athletes, setAthletes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchData = async () => {
      if (!user?.coachProfileId) {
        setLoading(false);
        return;
      }
      try {
        const profileRes = await apiClient.get(`/coaches/${user.coachProfileId}`);
        const fetchedProfile = profileRes.data;
        setProfile(fetchedProfile);

        if (fetchedProfile.sport?.id) {
          setSport(fetchedProfile.sport);

          const athletesRes = await apiClient.get(`/athletes/sport/${fetchedProfile.sport.id}`);
          setAthletes(athletesRes.data || []);
        }
      } catch (error) {
        console.error('Failed to fetch coach dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (profile && profile.verificationStatus !== 'approved') {
    return (
      <div className="max-w-2xl mx-auto mt-12">
        <Card className="border-warning/50 bg-warning/5">
          <CardContent className="p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-warning/20 flex items-center justify-center mb-6 text-warning">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-on-surface mb-3">Profile Pending Approval</h2>
            <p className="text-on-surface-muted text-lg mb-8 max-w-md mx-auto">
              Your coach profile is currently under review by an administrator. You will gain access to your dashboard and roster once your profile is approved.
            </p>
            <Link to="/dashboard/profile/edit">
              <Button variant="outline">Edit Profile Details</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-s4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-display font-bold text-primary">Coach Dashboard</h1>
          <p className="text-on-surface-muted mt-1">
            Welcome back, {profile ? `${profile.firstName} ${profile.lastName}` : user?.email}
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/dashboard/profile/coach/edit">
            <Button>Edit Profile</Button>
          </Link>
        </div>
      </div>

      <CoachProfileCard profile={profile} sport={sport} />
      <CoachDashboardStats athletes={athletes} />
    </div>
  );
};
