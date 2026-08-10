import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../lib/components/common/Card';
import { FileText, ClipboardList } from 'lucide-react';
import { Spinner } from '../../../lib/components/common/Spinner';
import { useAthleteForms } from '../../../lib/hooks/useAthleteForms';
import { AthleteFormCard } from '../../../lib/components/athlete/AthleteFormCard';

export const AthleteForms: React.FC = () => {
  const { pendingForms, submittedForms, loading } = useAthleteForms();

  if (loading) return <div className="flex justify-center p-8"><Spinner /></div>;

  return (
    <div className="flex flex-col gap-s4">
      <div>
        <h1 className="text-display font-bold text-primary">My Forms</h1>
        <p className="text-on-surface-muted mt-1">Manage and submit required compliance forms.</p>
      </div>

      <div className="grid grid-cols-1 gap-s4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Action Required
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pendingForms.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center bg-surface-hover rounded-lg border border-dashed border-border/50">
                <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
                  <ClipboardList className="w-8 h-8 text-primary/40" />
                </div>
                <h3 className="text-h3 font-semibold text-primary mb-2">No active forms</h3>
                <p className="text-sm text-on-surface-muted max-w-md">
                  You have no active forms. Forms will appear here when a coach or captain creates a form and assigns it to athletes in your sport.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pendingForms.map((form) => (
                  <AthleteFormCard key={form.id} form={form} status="pending" />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Submitted Forms</CardTitle>
          </CardHeader>
          <CardContent>
             {submittedForms.length === 0 ? (
               <p className="text-sm text-on-surface-muted py-4">You have not submitted any forms yet.</p>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                 {submittedForms.map((form) => (
                   <AthleteFormCard key={form.id} form={form} status="submitted" />
                 ))}
               </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
