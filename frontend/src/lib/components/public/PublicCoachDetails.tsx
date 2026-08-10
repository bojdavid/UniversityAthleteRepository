import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Mail, Phone, MessageCircle, Camera, Briefcase, Calendar } from 'lucide-react';

interface PublicCoachDetailsProps {
  email?: string;
  phoneNumber?: string;
  socialHandles?: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  staffId?: string;
}

export const PublicCoachDetails: React.FC<PublicCoachDetailsProps> = ({
  email,
  phoneNumber,
  socialHandles,
  staffId,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {email && (
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-on-surface">Email</div>
              <div className="text-sm text-on-surface-muted">{email}</div>
            </div>
          </div>
        )}
        
        {phoneNumber && (
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-on-surface">Phone</div>
              <div className="text-sm text-on-surface-muted">{phoneNumber}</div>
            </div>
          </div>
        )}
        
        {socialHandles?.twitter && (
          <div className="flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-on-surface">Twitter / X</div>
              <a href={`https://twitter.com/${socialHandles.twitter.replace('@', '')}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                {socialHandles.twitter}
              </a>
            </div>
          </div>
        )}

        {socialHandles?.instagram && (
          <div className="flex items-start gap-3">
            <Camera className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-on-surface">Instagram</div>
              <a href={`https://instagram.com/${socialHandles.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                {socialHandles.instagram}
              </a>
            </div>
          </div>
        )}

        {socialHandles?.linkedin && (
          <div className="flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-on-surface">LinkedIn</div>
              <a href={`https://${socialHandles.linkedin}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                View Profile
              </a>
            </div>
          </div>
        )}

        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-on-surface-muted shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-on-surface">Staff ID</div>
            <div className="text-sm text-on-surface-muted">{staffId || 'N/A'}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
