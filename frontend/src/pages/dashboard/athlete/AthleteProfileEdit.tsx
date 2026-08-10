import * as React from 'react';
import { Button } from '../../../lib/components/common/Button';
import { Spinner } from '../../../lib/components/common/Spinner';
import { Edit2 } from 'lucide-react';
import { AthleteProfileForm } from '../../../lib/components/athlete/AthleteProfileForm';
import { useAthleteProfileEdit } from '../../../lib/hooks/useAthleteProfileEdit';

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
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-s4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display font-bold text-primary">Athlete Profile</h1>
          <p className="text-on-surface-muted mt-1">View and update your personal and academic information.</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)}>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      <AthleteProfileForm
        defaultValues={defaultValues}
        faculties={faculties}
        sports={sports}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        onSubmit={onSubmit}
        isLoading={isSubmitting}
        error={error}
        success={success}
      />
    </div>
  );
};
