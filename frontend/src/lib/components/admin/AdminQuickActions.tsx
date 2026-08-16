import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Users, Settings, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';

export const AdminQuickActions: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Link to="/dashboard/users" className="block">
          <Button variant="outline" className="w-full justify-start border-border hover:bg-surface-hover hover:border-primary">
            <Users className="w-4 h-4 mr-2" />
            Manage Users
          </Button>
        </Link>
        <Link to="/dashboard/sports" className="block">
          <Button variant="outline" className="w-full justify-start border-border hover:bg-surface-hover hover:border-primary">
            <Settings className="w-4 h-4 mr-2" />
            Manage Sports & Institutions
          </Button>
        </Link>
        <Link to="/dashboard/audit" className="block">
          <Button variant="outline" className="w-full justify-start border-border hover:bg-surface-hover hover:border-primary">
            <Shield className="w-4 h-4 mr-2" />
            Review System Audits
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};
