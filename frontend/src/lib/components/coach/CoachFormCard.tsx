import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Clock, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CoachFormCardProps {
  form: any;
}

export const CoachFormCard: React.FC<CoachFormCardProps> = ({ form }) => {
  const navigate = useNavigate();

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg leading-tight truncate pr-2">{form.title}</CardTitle>
          <Badge variant={form.status === 'PUBLISHED' ? 'verified' : form.status === 'DRAFT' ? 'pending' : 'default'}>
            {form.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-on-surface-muted mb-4 line-clamp-2 min-h-[40px]">
          {form.description || 'No description provided.'}
        </p>
        
        <div className="flex flex-col gap-2 mb-4 text-sm text-on-surface-muted">
          <div className="flex justify-between items-center bg-surface p-2 rounded-md border border-border">
            <span className="font-semibold text-primary">Responses:</span>
            <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
              {form.responseCount || 0}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{form.isForAllAthletes ? 'All Athletes' : 'Specific Athletes'}</span>
          </div>
          {form.submissionDeadline && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-warning" />
              <span>Due: {new Date(form.submissionDeadline).toLocaleDateString()}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
          <Button 
            variant="secondary" 
            size="sm" 
            className="flex-1"
            onClick={() => navigate(`/dashboard/coach/registrations/${form.id}/responses`)}
            disabled={!form.responseCount}
          >
            View Responses
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1"
            onClick={() => navigate(`/dashboard/coach/registrations/${form.id}/edit`)}
          >
            Edit Form
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
