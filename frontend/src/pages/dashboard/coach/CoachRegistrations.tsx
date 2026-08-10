import * as React from 'react';
import { Card, CardContent } from '../../../lib/components/common/Card';
import { Button } from '../../../lib/components/common/Button';
import { FileText, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Spinner } from '../../../lib/components/common/Spinner';
import { useCoachRegistrations } from '../../../lib/hooks/useCoachRegistrations';
import { CoachFormCard } from '../../../lib/components/coach/CoachFormCard';

export const CoachRegistrations: React.FC = () => {
  const { forms, loading } = useCoachRegistrations();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-s4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-display font-bold text-primary">Registrations & Forms</h1>
          <p className="text-on-surface-muted mt-1">Manage registration forms and view athlete submissions.</p>
        </div>
        <Link to="/dashboard/coach/registrations/new">
          <Button className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5" />
            Create New Form
          </Button>
        </Link>
      </div>

      {forms.length === 0 ? (
        <Card className="border-dashed border-2 border-border bg-transparent">
          <CardContent className="flex flex-col items-center justify-center text-center py-16 px-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-h4 font-bold text-primary mb-2">No Forms Created Yet</h3>
            <p className="text-on-surface-muted max-w-md mx-auto mb-6">
              You haven't created any registration forms yet. Forms allow you to collect custom information, medical clearances, and waivers from your athletes.
            </p>
            <Link to="/dashboard/coach/registrations/new">
              <Button>Create Your First Form</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-s4">
          <h2 className="text-h4 font-bold text-primary mb-2 mt-4">Your Active Forms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-s4">
            {forms.map((form) => (
              <CoachFormCard key={form.id} form={form} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
