import * as React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '../../../../lib/components/common/Button';
import { Spinner } from '../../../../lib/components/common/Spinner';
import { ArrowLeft } from 'lucide-react';

import { useCoachForm } from '../../../../lib/hooks/useCoachForm';
import { BasicInfoSection } from './components/BasicInfoSection';
import { TargetAudienceSection } from './components/TargetAudienceSection';
import { CustomFieldsSection } from './components/CustomFieldsSection';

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

  if (loading) return <div className="flex justify-center p-8"><Spinner /></div>;

  return (
    <div className="flex flex-col gap-4 pb-12">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/dashboard/registrations')} className="px-2">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-display font-bold text-primary">{editFormId ? 'Edit Form' : 'Create New Form'}</h1>
          <p className="text-on-surface-muted mt-1">{editFormId ? 'Update your registration form.' : 'Design a registration form for your athletes.'}</p>
        </div>
      </div>

      <form className="flex flex-col gap-6">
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

        <div className="flex justify-end gap-4 mt-4">
          <Button type="button" variant="outline" onClick={() => navigate('/dashboard/registrations')}>Cancel</Button>
          <Button type="button" variant="secondary" disabled={submitting} onClick={(e) => handleSubmit(e, 'DRAFT')}>
            {submitting ? 'Saving...' : editFormId ? 'Save Draft' : 'Save as Draft'}
          </Button>
          <Button type="button" disabled={submitting} onClick={(e) => handleSubmit(e, 'PUBLISHED')}>
            {submitting ? <Spinner className="w-5 h-5 mr-2" /> : null}
            {submitting ? 'Saving...' : editFormId ? 'Update & Publish' : 'Create & Publish'}
          </Button>
        </div>
      </form>
    </div>
  );
};
