import * as React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Button } from '../../../../lib/components/shared/Button';
import { Spinner } from '../../../../lib/components/shared/Spinner';
import { ArrowLeft, Save, Send } from 'lucide-react';

import { useCoachForm } from '../../../../lib/hooks/coach/useCoachForm';
import { BasicInfoSection } from '../../../../lib/components/coach/form-builder/BasicInfoSection';
import { TargetAudienceSection } from '../../../../lib/components/coach/form-builder/TargetAudienceSection';
import { CustomFieldsSection } from '../../../../lib/components/coach/form-builder/CustomFieldsSection';

export const CoachCreateForm: React.FC = () => {
  const navigate = useNavigate();
  const { id: editFormId } = useParams<{ id: string }>();

  const {
    loading,
    submitting,
    sports,
    athletes,
    title,
    setTitle,
    description,
    setDescription,
    submissionDeadline,
    setSubmissionDeadline,
    targetType,
    setTargetType,
    selectedSportId,
    setSelectedSportId,
    athleteSelectionType,
    setAthleteSelectionType,
    selectedAthleteIds,
    toggleAthleteSelection,
    fields,
    addField,
    removeField,
    updateField,
    handleSubmit
  } = useCoachForm(editFormId);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading form builder configuration...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <Link to="/dashboard/registrations" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] hover:text-blue-900 transition-colors mb-2">
            <ArrowLeft className="w-4 h-4" />
            Back to All Forms
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
            {editFormId ? 'Edit Clearance Form' : 'Design New Registration Form'}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {editFormId 
              ? 'Update existing form fields, audience eligibility, and deadlines.' 
              : 'Construct questionnaires and eligibility clearance protocols for your varsity roster.'}
          </p>
        </div>
      </div>

      <form className="space-y-6">
        <BasicInfoSection 
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          submissionDeadline={submissionDeadline}
          setSubmissionDeadline={setSubmissionDeadline}
        />

        <TargetAudienceSection 
          sports={sports}
          athletes={athletes}
          targetType={targetType}
          setTargetType={setTargetType}
          selectedSportId={selectedSportId}
          setSelectedSportId={setSelectedSportId}
          athleteSelectionType={athleteSelectionType}
          setAthleteSelectionType={setAthleteSelectionType}
          selectedAthleteIds={selectedAthleteIds}
          toggleAthleteSelection={toggleAthleteSelection}
        />

        <CustomFieldsSection 
          fields={fields}
          addField={addField}
          removeField={removeField}
          updateField={updateField}
        />

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 border-t border-slate-200">
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => navigate('/dashboard/registrations')}
            className="w-full sm:w-auto text-xs font-bold"
          >
            Cancel
          </Button>
          <Button 
            type="button" 
            variant="secondary" 
            disabled={submitting} 
            onClick={(e) => handleSubmit(e, 'DRAFT')}
            className="w-full sm:w-auto text-xs font-bold gap-1.5"
          >
            <Save className="w-4 h-4" />
            {submitting ? 'Saving...' : editFormId ? 'Save as Draft' : 'Save Draft'}
          </Button>
          <Button 
            type="button" 
            variant="accent"
            disabled={submitting} 
            onClick={(e) => handleSubmit(e, 'PUBLISHED')}
            className="w-full sm:w-auto text-xs font-bold gap-1.5 shadow-sm"
          >
            {submitting ? <Spinner className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            {submitting ? 'Publishing...' : editFormId ? 'Update & Publish Form' : 'Create & Publish Form'}
          </Button>
        </div>
      </form>
    </div>
  );
};

