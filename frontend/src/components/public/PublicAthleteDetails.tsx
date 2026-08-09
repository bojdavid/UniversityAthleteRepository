import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Users, Award, Trophy, Mail, Phone, MessageCircle, Camera, Briefcase } from 'lucide-react';

interface PublicAthleteDetailsProps {
  profile: any;
}

export const PublicAthleteDetails: React.FC<PublicAthleteDetailsProps> = ({ profile }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-s4">
      <div className="md:col-span-2 space-y-s4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Sports & Coaches
            </CardTitle>
          </CardHeader>
          <CardContent>
            {profile.sports && profile.sports.length > 0 ? (
              <ul className="space-y-4">
                {profile.sports.map((sport: any) => (
                  <li key={sport.id} className="flex gap-4 p-4 rounded-lg bg-surface-hover border border-border">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">{sport.name}</h4>
                      <p className="text-sm text-on-surface-muted mt-1">
                        Coach: {sport.coach ? `${sport.coach.firstName || ''} ${sport.coach.lastName || ''}`.trim() || 'Unknown' : 'No coach for this sport yet'}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-on-surface-muted">No sports assigned.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-secondary" />
              Key Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex gap-4 p-4 rounded-lg bg-surface-hover border border-border">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                  <Trophy className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">No achievements listed yet</h4>
                  <p className="text-sm text-on-surface-muted mt-1">Check back later.</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <div className="space-y-s4">
        <Card>
          <CardHeader>
            <CardTitle>Biography</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-on-surface-muted leading-relaxed">
              {profile.biography || 'No biography provided.'}
            </p>
          </CardContent>
        </Card>

        {(profile.email || profile.phoneNumber || profile.socialHandles) && (
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {profile.email && (
                <div className="flex items-center gap-3 text-sm text-on-surface">
                  <Mail className="w-4 h-4 text-primary" />
                  <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a>
                </div>
              )}
              {profile.phoneNumber && (
                <div className="flex items-center gap-3 text-sm text-on-surface">
                  <Phone className="w-4 h-4 text-primary" />
                  <a href={`tel:${profile.phoneNumber}`} className="hover:underline">{profile.phoneNumber}</a>
                </div>
              )}
              {profile.socialHandles?.twitter && (
                <div className="flex items-center gap-3 text-sm text-on-surface">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <a href={`https://twitter.com/${profile.socialHandles.twitter.replace('@', '')}`} target="_blank" rel="noreferrer" className="hover:underline">
                    {profile.socialHandles.twitter}
                  </a>
                </div>
              )}
              {profile.socialHandles?.instagram && (
                <div className="flex items-center gap-3 text-sm text-on-surface">
                  <Camera className="w-4 h-4 text-primary" />
                  <a href={`https://instagram.com/${profile.socialHandles.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="hover:underline">
                    {profile.socialHandles.instagram}
                  </a>
                </div>
              )}
              {profile.socialHandles?.linkedin && (
                <div className="flex items-center gap-3 text-sm text-on-surface">
                  <Briefcase className="w-4 h-4 text-primary" />
                  <a href={`https://${profile.socialHandles.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline">
                    LinkedIn Profile
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
