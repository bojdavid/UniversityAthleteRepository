import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Mail, Phone, MessageCircle, Camera, Globe, Shield, Contact } from 'lucide-react';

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
    <Card className="rounded-2xl border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
        <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
          <Contact className="w-5 h-5 text-[#002147]" />
          Official Contact & Staff ID
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-3">
        {staffId && (
          <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <Shield className="w-4 h-4 text-[#002147] shrink-0" />
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">University Staff ID</span>
              <span className="font-mono font-bold text-slate-800">{staffId}</span>
            </div>
          </div>
        )}

        {email && (
          <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <Mail className="w-4 h-4 text-[#002147] shrink-0" />
            <a href={`mailto:${email}`} className="hover:underline font-semibold truncate">
              {email}
            </a>
          </div>
        )}
        
        {phoneNumber && (
          <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <Phone className="w-4 h-4 text-[#002147] shrink-0" />
            <a href={`tel:${phoneNumber}`} className="hover:underline font-semibold">
              {phoneNumber}
            </a>
          </div>
        )}
        
        {socialHandles?.twitter && (
          <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <MessageCircle className="w-4 h-4 text-[#002147] shrink-0" />
            <a href={`https://twitter.com/${socialHandles.twitter.replace('@', '')}`} target="_blank" rel="noreferrer" className="hover:underline font-semibold">
              @{socialHandles.twitter.replace('@', '')}
            </a>
          </div>
        )}

        {socialHandles?.instagram && (
          <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <Camera className="w-4 h-4 text-[#002147] shrink-0" />
            <a href={`https://instagram.com/${socialHandles.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="hover:underline font-semibold">
              @{socialHandles.instagram.replace('@', '')}
            </a>
          </div>
        )}

        {socialHandles?.linkedin && (
          <div className="flex items-center gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <Globe className="w-4 h-4 text-[#002147] shrink-0" />
            <a href={`https://${socialHandles.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline font-semibold truncate">
              LinkedIn Profile
            </a>
          </div>
        )}

        {!email && !phoneNumber && !socialHandles && !staffId && (
          <p className="text-xs text-slate-400 italic">No contact information recorded.</p>
        )}
      </CardContent>
    </Card>
  );
};

