import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { User } from 'lucide-react';

interface PublicCoachBioProps {
  biography?: string;
}

export const PublicCoachBio: React.FC<PublicCoachBioProps> = ({ biography }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <User className="w-5 h-5 text-ui-blue" />
          Biography
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-on-surface-muted leading-relaxed whitespace-pre-wrap">
          {biography || 'No biography provided.'}
        </p>
      </CardContent>
    </Card>
  );
};
