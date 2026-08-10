import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../lib/components/common/Card';

import { Button } from '../../../lib/components/common/Button';


export const AdminAuditReview: React.FC = () => {
  return (
    <div className="flex flex-col gap-s4">
      <div>
        <h1 className="text-display font-bold text-primary">System Audit Logs</h1>
        <p className="text-on-surface-muted mt-1">Review system events, access logs, and administrative actions.</p>
      </div>

      <div className="grid grid-cols-1 gap-s4">
        <Card>
          <CardHeader>
            <CardTitle>Recent Critical Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-on-surface-muted">No recent audit logs available.</p>
            </div>
            <div className="mt-s4 pt-4 border-t border-border flex justify-center">
              <Button variant="ghost">Load More Logs</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
