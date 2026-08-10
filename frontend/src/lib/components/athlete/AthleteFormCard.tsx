import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AthleteFormCardProps {
  form: any;
  status: 'pending' | 'submitted';
}

export const AthleteFormCard: React.FC<AthleteFormCardProps> = ({ form, status }) => {
  return (
    <Card className={`border ${status === 'pending' ? 'border-warning/30' : 'border-border'} bg-surface-hover`}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg truncate pr-2">{form.title}</CardTitle>
          <div className="flex gap-2">
            {status === 'pending' && <Badge variant="pending">Pending</Badge>}
            {status === 'submitted' && (
              <>
                {form.hasUpdates && <Badge variant="pending">Updated</Badge>}
                <Badge variant="verified">Submitted</Badge>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-on-surface-muted mb-4 line-clamp-2 min-h-[40px]">
          {form.description || 'No description provided.'}
        </p>
        
        {status === 'pending' && form.submissionDeadline && (
          <div className="flex items-center gap-2 mb-4 text-sm font-medium text-warning">
            <Clock className="w-4 h-4" />
            <span>Due: {new Date(form.submissionDeadline).toLocaleDateString()}</span>
          </div>
        )}

        <Link to={`/dashboard/forms/${form.id}/fill`}>
          <Button variant={status === 'pending' ? 'primary' : 'secondary'} className="w-full">
            {status === 'pending' ? 'Fill Out Form' : 'Update Form'}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};
