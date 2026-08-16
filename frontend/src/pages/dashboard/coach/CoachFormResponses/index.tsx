import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../../../lib/components/shared/Button';
import { Spinner } from '../../../../lib/components/shared/Spinner';
import { useFormResponses } from '../../../../lib/hooks/coach/useFormResponses';
import { FormResponsesHeader } from '../../../../lib/components/coach/FormResponsesHeader';
import { FormResponsesTable } from '../../../../lib/components/coach/FormResponsesTable';

export const CoachFormResponses: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const {
    loading,
    form,
    responsesData,
    filteredResponses,
    searchTerm,
    setSearchTerm,
    exporting,
    handleExportCsv
  } = useFormResponses(id);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!form) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-error mb-2">Form not found</h2>
        <Link to="/dashboard/registrations">
          <Button>Back to Forms</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <FormResponsesHeader 
        formTitle={form.title}
        exporting={exporting}
        disabledExport={responsesData.length === 0}
        onExport={handleExportCsv}
      />

      <FormResponsesTable 
        formFields={form.fields}
        responsesDataLength={responsesData.length}
        filteredResponses={filteredResponses}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
    </div>
  );
};
