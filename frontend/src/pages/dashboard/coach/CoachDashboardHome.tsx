import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../lib/components/shared/Button';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { CoachProfileCard } from '../../../lib/components/coach/CoachProfileCard';
import { CoachDashboardStats } from '../../../lib/components/coach/CoachDashboardStats';
import { Card, CardContent } from '../../../lib/components/shared/Card';
import { AlertCircle, Trophy, Settings } from 'lucide-react';
import { useCoachDashboard } from '../../../lib/hooks/coach/useCoachDashboard';

export const CoachDashboardHome: React.FC = () => {
  const { user, profile, sport, athletes, forms, loading } = useCoachDashboard();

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
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/dashboard/competitions">
            <Button variant="outline" className="text-xs font-bold flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#FFD700]" />
              <span>Competitions & Honors</span>
            </Button>
          </Link>
          <Link to="/dashboard/profile/coach/edit">
            <Button variant="secondary" className="text-xs font-semibold flex items-center gap-1.5">
              <Settings className="w-4 h-4" />
              <span>Edit Profile</span>
            </Button>
          </Link>
        </div>
      </div>

      <CoachProfileCard profile={profile} sport={sport} />
      <CoachDashboardStats athletes={athletes} forms={forms} />
    </div>
  );
};
