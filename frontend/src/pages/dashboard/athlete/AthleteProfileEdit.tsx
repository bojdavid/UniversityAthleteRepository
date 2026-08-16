import * as React from 'react';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { ShieldCheck } from 'lucide-react';
import { AthleteProfileForm } from '../../../lib/components/athlete/AthleteProfileForm';
import { useAthleteProfileEdit } from '../../../lib/hooks/athletes/useAthleteProfileEdit';

export const AthleteProfileEdit: React.FC = () => {
  const {
    loading,
    success,
    error,
    isEditing,
    setIsEditing,
    isSubmitting,
    faculties,
    sports,
    defaultValues,
    onSubmit
  } = useAthleteProfileEdit();

  if (loading || !defaultValues) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading student athlete record...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            Varsity Student Athlete Record
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
            Athlete Profile & Dossier
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Maintain your academic credentials, enrolled sporting divisions, contact details, and athletic bio.
          </p>
        </div>
      </div>

      <AthleteProfileForm
        defaultValues={defaultValues}
        faculties={faculties}
        sports={sports}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        onSubmit={onSubmit}
        isLoading={isSubmitting}
        error={error || undefined}
        success={success}
      />
    </div>
  );
};

