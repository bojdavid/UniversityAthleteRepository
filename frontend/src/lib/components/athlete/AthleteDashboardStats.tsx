import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Button } from '../common/Button';
import { Trophy, FileText, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AthleteDashboardStatsProps {
  profile: any;
  pendingFormsCount?: number;
}

export const AthleteDashboardStats: React.FC<AthleteDashboardStatsProps> = ({ profile, pendingFormsCount = 0 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-s4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-secondary" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-display font-bold text-primary">N/A</p>
          <p className="text-sm text-on-surface-muted mt-1">Data not currently tracked</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Pending Forms
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-display font-bold text-on-surface-muted">{pendingFormsCount}</p>
          <p className="text-sm text-on-surface-muted mt-1">Forms awaiting your submission</p>
          <div className="mt-4">
            <Link to="/dashboard/forms">
              <Button variant="secondary" size="sm" className="w-full">View Forms</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-success" />
            Profile Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-h3 font-bold text-success">
            {profile?.verificationStatus === 'approved' ? 'Verified' : 'Pending'}
          </p>
          <p className="text-sm text-on-surface-muted mt-1">
            {profile?.verificationStatus === 'approved'
              ? 'Your profile is visible to coaches' 
              : 'Awaiting admin or coach verification'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
