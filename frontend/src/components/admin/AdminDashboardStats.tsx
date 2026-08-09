import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Users, Settings, Shield, Activity } from 'lucide-react';

export const AdminDashboardStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-s4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-on-surface-muted flex items-center justify-between">
            Total Users
            <Users className="w-4 h-4 text-on-surface-muted" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-primary">N/A</p>
          <p className="text-xs text-on-surface-muted mt-1">Data not available</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-on-surface-muted flex items-center justify-between">
            Active Sports
            <Activity className="w-4 h-4 text-on-surface-muted" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-primary">N/A</p>
          <p className="text-xs text-on-surface-muted mt-1">Data not available</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-on-surface-muted flex items-center justify-between">
            System Health
            <Settings className="w-4 h-4 text-on-surface-muted" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-success">N/A</p>
          <p className="text-xs text-on-surface-muted mt-1">Data not available</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-on-surface-muted flex items-center justify-between">
            Pending Audits
            <Shield className="w-4 h-4 text-on-surface-muted" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-warning">0</p>
          <p className="text-xs text-on-surface-muted mt-1">Requires admin review</p>
        </CardContent>
      </Card>
    </div>
  );
};
