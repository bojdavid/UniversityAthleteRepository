import * as React from 'react';
import { Card, CardContent } from '../../../lib/components/shared/Card';
import { Button } from '../../../lib/components/shared/Button';
import { FileText, PlusCircle, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { useCoachRegistrations } from '../../../lib/hooks/coach/useCoachRegistrations';
import { CoachFormCard } from '../../../lib/components/coach/CoachFormCard';

export const CoachRegistrations: React.FC = () => {
  const { forms, loading } = useCoachRegistrations();

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading forms and registration catalog...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
            <ClipboardCheck className="w-3.5 h-3.5" />
            Compliance & Registrations
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
            Registration & Clearance Forms
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Publish custom questionnaires, medical clearances, waivers, and review submitted athlete records.
          </p>
        </div>
        <Link to="/dashboard/coach/registrations/new">
          <Button variant="accent" className="flex items-center gap-2 text-xs font-bold shadow-xs">
            <PlusCircle className="w-4 h-4" />
            <span>Create New Form</span>
          </Button>
        </Link>
      </div>

      {forms.length === 0 ? (
        <Card className="rounded-3xl border-dashed border-2 border-slate-300 bg-white/50 p-12 text-center">
          <CardContent className="flex flex-col items-center justify-center p-0">
            <div className="w-16 h-16 bg-[#E4F1FF] text-[#002147] rounded-2xl flex items-center justify-center mb-4 shadow-xs">
              <FileText className="w-8 h-8 text-[#002147]" />
            </div>
            <h3 className="text-lg font-extrabold text-[#002147] mb-1">No Forms Created Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
              Create registration forms and surveys to collect required physicals, tournament clearances, and eligibility documents from your roster.
            </p>
            <Link to="/dashboard/coach/registrations/new">
              <Button variant="accent" size="sm" className="text-xs font-bold">
                Create First Registration Form
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#002147] uppercase tracking-wider">
              Active Registration Forms ({forms.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
              <CoachFormCard key={form.id} form={form} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

