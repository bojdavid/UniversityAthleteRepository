import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Button } from '../common/Button';
import { Users, Activity, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CoachDashboardStatsProps {
  athletes: any[];
}

export const CoachDashboardStats: React.FC<CoachDashboardStatsProps> = ({ athletes }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-s4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-secondary" />
            Active Roster
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-display font-bold text-primary">{athletes.length}</p>
          <p className="text-sm text-on-surface-muted mt-1">Athletes currently active</p>
          <div className="mt-4">
            <Link to="/dashboard/roster">
              <Button variant="secondary" size="sm" className="w-full">View Roster</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-success" />
            Recent Registrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-display font-bold text-success">N/A</p>
          <p className="text-sm text-on-surface-muted mt-1">Data not currently tracked</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-warning" />
            Pending Clearances
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-display font-bold text-warning">N/A</p>
          <p className="text-sm text-on-surface-muted mt-1">Data not currently tracked</p>
          <div className="mt-4">
            <Link to="/dashboard/registrations">
              <Button variant="outline" size="sm" className="w-full border-border">Review Forms</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
