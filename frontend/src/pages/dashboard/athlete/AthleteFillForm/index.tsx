import * as React from 'react';
import { useParams } from 'react-router-dom';
import { Spinner } from '../../../../lib/components/shared/Spinner';
import { useAthleteForm } from '../../../../lib/hooks/athletes/useAthleteForm';

import { AthleteFormHeader } from '../../../../lib/components/athlete/AthleteFormHeader';
import { AthleteFormFieldsRenderer } from '../../../../lib/components/athlete/AthleteFormFieldsRenderer';

export const AthleteFillForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const {
    form,
    loading,
    submitting,
    error,
    responses,
    isUpdating,
    handleChange,
    handleSubmit
  } = useAthleteForm(id);

  if (loading) return <div className="flex justify-center p-8"><Spinner /></div>;
  if (!form) return <div className="p-8 text-center text-error">Form not found.</div>;

  return (
    <div className="flex flex-col gap-s4 max-w-3xl mx-auto w-full">
      <AthleteFormHeader 
        title={form.title} 
        description={form.description} 
      />

      <AthleteFormFieldsRenderer 
        fields={form.fields}
        responses={responses}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        isUpdating={isUpdating}
        submitting={submitting}
        error={error}
      />
    </div>
  );
};
