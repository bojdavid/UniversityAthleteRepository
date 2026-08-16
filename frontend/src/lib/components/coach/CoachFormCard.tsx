import * as React from 'react';
import { Card, CardTitle, CardContent } from '../shared/Card';
import { Badge } from '../shared/Badge';
import { Button } from '../shared/Button';
import { FileText, ArrowRight, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CoachFormCardProps {
  form: any;
}

export const CoachFormCard: React.FC<CoachFormCardProps> = ({ form }) => {
  const navigate = useNavigate();
  const isPublished = form.status === 'PUBLISHED';
  const responseCount = form.responseCount || form.submissionsCount || 0;

  return (
    <Card className="rounded-3xl border border-slate-200 shadow-xs hover:shadow-md hover:border-[#002147]/30 transition-all bg-white flex flex-col justify-between overflow-hidden">
      <div>
        <div className="p-6 bg-slate-50/70 border-b border-slate-100 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#002147] text-[#FFD700] flex items-center justify-center font-bold text-sm shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <CardTitle className="text-base font-extrabold text-[#002147] line-clamp-1">
                {form.title}
              </CardTitle>
              <span className="text-[11px] font-semibold text-slate-500 block">
                {form.isForAllAthletes ? 'Open to All Varsity Athletes' : 'Restricted Squad Form'}
              </span>
            </div>
          </div>
          <Badge variant={isPublished ? 'verified' : 'pending'} className="text-[10px] uppercase font-bold shrink-0">
            {form.status || 'DRAFT'}
          </Badge>
        </div>

        <CardContent className="p-6 space-y-4">
          <p className="text-xs text-slate-600 line-clamp-2 min-h-[32px]">
            {form.description || 'No specific instructions provided for this clearance form.'}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-[#E4F1FF]/60 p-3 rounded-2xl border border-[#002147]/10">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Responses</span>
              <span className="text-lg font-extrabold text-[#002147]">{responseCount}</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Deadline</span>
              <span className="text-xs font-bold text-slate-700 truncate block mt-1">
                {form.submissionDeadline 
                  ? new Date(form.submissionDeadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
                  : 'Open Ended'}
              </span>
            </div>
          </div>
        </CardContent>
      </div>

      <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center gap-2">
        <Button 
          variant="secondary" 
          size="sm" 
          className="flex-1 text-xs font-bold"
          onClick={() => navigate(`/dashboard/coach/registrations/${form.id}/responses`)}
          disabled={!responseCount}
        >
          <span>Submissions</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="px-3 text-xs font-bold"
          onClick={() => navigate(`/dashboard/coach/registrations/${form.id}/edit`)}
          title="Edit Form"
        >
          <Edit3 className="w-3.5 h-3.5 text-slate-700" />
        </Button>
      </div>
    </Card>
  );
};

