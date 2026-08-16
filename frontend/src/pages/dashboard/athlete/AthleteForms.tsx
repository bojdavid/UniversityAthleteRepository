import * as React from 'react';
import { ClipboardList, CheckCircle2, AlertCircle } from 'lucide-react';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { useAthleteForms } from '../../../lib/hooks/athletes/useAthleteForms';
import { AthleteFormCard } from '../../../lib/components/athlete/AthleteFormCard';

export const AthleteForms: React.FC = () => {
  const { pendingForms, submittedForms, loading } = useAthleteForms();

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading compliance forms...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
          <ClipboardList className="w-3.5 h-3.5" />
          Athletic Clearance & Compliance
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
          My Compliance & Registration Forms
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Review, complete, and track all assigned varsity forms, medical declarations, and tournament rosters.
        </p>
      </div>

      {/* Action Required Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-bold text-[#002147]">Action Required ({pendingForms.length})</h2>
        </div>

        {pendingForms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#002147]">You are all caught up!</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
              You have no outstanding forms or clearance submissions. When your coach assigns a new form, it will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {pendingForms.map((form) => (
              <AthleteFormCard key={form.id} form={form} status="pending" />
            ))}
          </div>
        )}
      </div>

      {/* Submitted Forms History */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-[#002147]">Submitted Forms ({submittedForms.length})</h2>
        </div>

        {submittedForms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs">
            <p className="text-xs text-slate-400 italic">No submitted form records found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {submittedForms.map((form) => (
              <AthleteFormCard key={form.id} form={form} status="submitted" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

