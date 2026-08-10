import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Award } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AthleteTeamsProps {
  sports: any[];
}

export const AthleteTeams: React.FC<AthleteTeamsProps> = ({ sports }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sport And Coaches</CardTitle>
      </CardHeader>
      <CardContent>
        {sports && sports.length > 0 ? (
          <div className="space-y-4">
            {sports.map((sport: any) => (
              <div key={sport.id} className="bg-surface-hover border border-border rounded-lg p-s3 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">{sport.name}</h4>
                    <p className="text-sm text-on-surface-muted">
                      Coach:{' '}
                      {sport.coach ? (
                        <Link to={`/coach/${sport.coach.id}`} className="hover:underline text-primary font-medium">
                          {`${sport.coach.firstName || ''} ${sport.coach.lastName || ''}`.trim()}
                        </Link>
                      ) : (
                        'No coach for this sport yet'
                      )}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-full border border-success/20">
                  Active Member
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-on-surface-muted py-4">You are not currently enrolled in any sports.</p>
        )}
      </CardContent>
    </Card>
  );
};
