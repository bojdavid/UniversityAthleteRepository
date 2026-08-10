import * as React from 'react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Book, User, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PublicAthleteHeroProps {
  profile: any;
  fullName: string;
}

export const PublicAthleteHero: React.FC<PublicAthleteHeroProps> = ({ profile, fullName }) => {
  const navigate = useNavigate();
  return (
    <div className="bg-surface rounded-xl border border-border p-s4 md:p-s5 flex flex-col md:flex-row gap-s4 items-start md:items-center">
      <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-display shadow-sm overflow-hidden">
        {profile.profilePhoto ? (
          <img src={profile.profilePhoto} alt={fullName} className="w-full h-full object-cover" />
        ) : (
          fullName.charAt(0)
        )}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-display font-bold text-primary">{fullName}</h1>
          <Badge variant={profile.verificationStatus === 'approved' ? 'verified' : 'pending'}>
            {profile.verificationStatus || 'Pending'}
          </Badge>
        </div>
        
        {profile.sports && profile.sports.length > 0 && (
          <p className="text-h3 text-on-surface-muted font-medium mb-4">
            {profile.sports.map((s: any) => s.name).join(' • ')}
          </p>
        )}
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-on-surface-muted">
          <div className="flex items-center gap-1">
            <Book className="w-4 h-4" /> {profile.faculty?.name || 'No Faculty'} - {profile.department?.name || 'No Dept'}
          </div>
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" /> {profile.matricNumber}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" /> Class of {profile.yearOfEntry + 4}
          </div>
        </div>
      </div>
      <div className="shrink-0 flex flex-col gap-2 w-full md:w-auto mt-4 md:mt-0">
        {profile.sports && profile.sports.filter((s: any) => s.coach).length > 0 ? (
          profile.sports.filter((s: any) => s.coach).map((sport: any) => (
            <Button 
              key={sport.id} 
              className="w-full md:w-auto"
              onClick={() => navigate(`/coach/${sport.coach.id}`)}
            >
              Contact {sport.name} Coach
            </Button>
          ))
        ) : (
          <Button className="w-full md:w-auto" disabled>
            No Coach Available
          </Button>
        )}
      </div>
    </div>
  );
};
