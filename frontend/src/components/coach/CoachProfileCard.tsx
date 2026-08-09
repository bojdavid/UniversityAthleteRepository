import * as React from 'react';
import { Card, CardContent } from '../common/Card';
import { Medal } from 'lucide-react';

interface CoachProfileCardProps {
  profile: any;
  sport: any;
}

export const CoachProfileCard: React.FC<CoachProfileCardProps> = ({ profile, sport }) => {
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
          <div className="flex items-center gap-3">
            <h2 className="text-h2 font-bold text-primary">{profile.firstName} {profile.lastName}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-on-surface-muted mt-2">
            <div className="flex items-center gap-1">
              <Medal className="w-4 h-4" /> 
              <span className="font-medium text-on-surface">Assigned Sport:</span> 
              {sport ? sport.name : 'Does not exist'}
            </div>
          </div>
          {profile.biography && (
            <p className="mt-3 text-sm text-on-surface line-clamp-2">{profile.biography}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
