import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Button } from '../common/Button';
import { Users, Activity, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CoachDashboardStatsProps {
  athletes: any[];
  forms?: any[];
}

export const CoachDashboardStats: React.FC<CoachDashboardStatsProps> = ({ athletes, forms = [] }) => {
  const activeForms = forms.filter(f => f.status === 'PUBLISHED');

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
            Active Forms
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-display font-bold text-success">{activeForms.length}</p>
          <p className="text-sm text-on-surface-muted mt-1 mb-3">Published registration forms</p>
          
          {activeForms.length > 0 && (
            <div className="space-y-2 mt-4 pt-4 border-t border-border">
              <p className="text-xs font-semibold text-on-surface-muted uppercase tracking-wider">Recent Responses</p>
              {activeForms.slice(0, 3).map(form => (
                <div key={form.id} className="flex justify-between items-center text-sm">
                  <span className="truncate pr-2 text-on-surface">{form.title}</span>
                  <span className="font-medium bg-surface-hover px-2 py-0.5 rounded-full whitespace-nowrap text-xs">
                    {form.responseCount || 0} / {athletes.length}
                  </span>
                </div>
              ))}
            </div>
          )}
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
