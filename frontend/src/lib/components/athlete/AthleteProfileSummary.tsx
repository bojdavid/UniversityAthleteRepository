import * as React from 'react';
import { Card, CardContent } from '../common/Card';
import { Book, Users, Calendar } from 'lucide-react';

interface AthleteProfileSummaryProps {
  profile: any;
}

export const AthleteProfileSummary: React.FC<AthleteProfileSummaryProps> = ({ profile }) => {
  if (!profile) return null;

  return (
    <Card className="bg-surface border border-border shadow-sm">
      <CardContent className="p-s4 flex flex-col md:flex-row gap-6">
        <div className="w-24 h-24 shrink-0 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-h2 overflow-hidden shadow-sm">
          {profile.profilePhoto ? (
            <img src={profile.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            profile.firstName?.charAt(0)
          )}
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-h2 font-bold text-primary">{profile.firstName} {profile.lastName}</h2>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-on-surface-muted">
            <div className="flex items-center gap-2">
              <Book className="w-4 h-4 text-primary" />
              <span className="font-medium text-on-surface">Faculty:</span> {profile.faculty?.name || 'N/A'}
            </div>
            <div className="flex items-center gap-2">
              <Book className="w-4 h-4 text-primary" />
              <span className="font-medium text-on-surface">Dept:</span> {profile.department?.name || 'N/A'}
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="font-medium text-on-surface">Matric No:</span> {profile.matricNumber || 'N/A'}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="font-medium text-on-surface">Class of:</span> {profile.yearOfEntry ? profile.yearOfEntry + 4 : 'N/A'}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
