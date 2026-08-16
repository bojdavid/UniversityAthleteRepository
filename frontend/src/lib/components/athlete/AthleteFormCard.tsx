import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Button } from '../shared/Button';
import { Badge } from '../shared/Badge';
import { Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AthleteFormCardProps {
  form: any;
  status: 'pending' | 'submitted';
}

export const AthleteFormCard: React.FC<AthleteFormCardProps> = ({ form, status }) => {
  return (
    <Card className={`rounded-2xl border ${status === 'pending' ? 'border-amber-200 shadow-xs' : 'border-slate-200 shadow-xs'} bg-white overflow-hidden flex flex-col justify-between`}>
      <div>
        <CardHeader className="p-5 pb-3 border-b border-slate-100 bg-slate-50/50">
          <div className="flex justify-between items-start gap-2">
            <div className="min-w-0 flex-1">
              <CardTitle className="text-base font-extrabold text-[#002147] truncate">{form.title}</CardTitle>
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mt-0.5">
                {form.sport?.name || 'Varsity Compliance'}
              </span>
            </div>
            <div className="flex gap-1.5 shrink-0">
              {status === 'pending' && <Badge variant="pending" className="text-[10px] font-bold">Action Required</Badge>}
              {status === 'submitted' && (
                <>
                  {form.hasUpdates && <Badge variant="pending" className="text-[10px] font-bold">Updated</Badge>}
                  <Badge variant="verified" className="text-[10px] font-bold">Submitted</Badge>
                </>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-5">
          <p className="text-xs text-slate-600 mb-4 line-clamp-2 min-h-[32px] leading-relaxed">
            {form.description || 'No specific description provided for this form.'}
          </p>
          
          {status === 'pending' && form.submissionDeadline && (
            <div className="flex items-center gap-1.5 mb-4 text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
              <Clock className="w-3.5 h-3.5" />
              <span>Deadline: {new Date(form.submissionDeadline).toLocaleDateString()}</span>
            </div>
          )}
        </CardContent>
      </div>

      <div className="p-5 pt-0">
        <Link to={`/dashboard/forms/${form.id}/fill`}>
          <Button 
            variant={status === 'pending' ? 'primary' : 'secondary'} 
            size="sm"
            className="w-full text-xs font-bold justify-center gap-1.5"
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            {status === 'pending' ? 'Fill Out Clearance' : 'Review & Update Response'}
          </Button>
        </Link>
      </div>
    </Card>
  );
};

