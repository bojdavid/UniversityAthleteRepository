import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/common/Card';
import { Badge } from '../../../components/common/Badge';
import { Button } from '../../../components/common/Button';
import { CheckCircle, XCircle, Clock } from 'lucide-react';


export const CoachRegistrations: React.FC = () => {
  return (
    <div className="flex flex-col gap-s4">
      <div>
        <h1 className="text-display font-bold text-primary">Registrations & Forms</h1>
        <p className="text-on-surface-muted mt-1">Review and approve athlete registration forms.</p>
      </div>

      <div className="grid grid-cols-1 gap-s4">
        <Card>
          <CardHeader>
            <CardTitle>Needs Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-surface-hover border border-warning/30 rounded-lg p-s3 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <Clock className="w-5 h-5 text-warning" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Medical Clearance - Jane Doe {i}</h4>
                      <p className="text-sm text-on-surface-muted">Submitted on: Aug 8, 2026</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="pending">Pending Review</Badge>
                    <Button size="sm">Review Document</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recently Processed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-surface border border-border rounded-lg p-s3 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {i === 1 ? <CheckCircle className="w-5 h-5 text-success" /> : <XCircle className="w-5 h-5 text-error" />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Liability Waiver - John Smith {i}</h4>
                      <p className="text-sm text-on-surface-muted">Processed on: Aug 5, 2026</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={i === 1 ? 'verified' : 'pending'}>
                      {i === 1 ? 'Approved' : 'Rejected'}
                    </Badge>
                    <Button variant="outline" size="sm" className="border-border">View Notes</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
