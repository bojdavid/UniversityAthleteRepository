import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { FileText } from 'lucide-react';

interface PublicCoachBioProps {
  biography?: string;
}

export const PublicCoachBio: React.FC<PublicCoachBioProps> = ({ biography }) => {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5">
        <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
          <FileText className="w-5 h-5 text-[#002147]" />
          Coaching Philosophy & Biography
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
          {biography || 'No biography or coaching philosophy recorded on file.'}
        </p>
      </CardContent>
    </Card>
  );
};

