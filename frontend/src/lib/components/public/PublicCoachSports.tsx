import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Badge } from '../common/Badge';
import { Award } from 'lucide-react';
import type { Sport } from '../../types';

interface PublicCoachSportsProps {
  sport?: Sport;
}

export const PublicCoachSports: React.FC<PublicCoachSportsProps> = ({ sport }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Award className="w-5 h-5 text-ui-blue" />
          Sports
        </CardTitle>
      </CardHeader>
      <CardContent>
        {sport ? (
          <div className="flex flex-wrap gap-2">
            <Badge variant="default" className="text-sm py-1.5 px-3">
              {sport.name}
            </Badge>
          </div>
        ) : (
          <p className="text-on-surface-muted italic">No sports assigned.</p>
        )}
      </CardContent>
    </Card>
  );
};
