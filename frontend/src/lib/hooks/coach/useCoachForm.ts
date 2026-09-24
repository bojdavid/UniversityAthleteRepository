import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { coachesApi, formsApi, athletesApi } from '../../api';
import { useAuthStore } from '../../stores/authStore';
import type { FormFieldData, Sport } from '../../types';

export const useCoachForm = (editFormId?: string) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [loading, setLoading] = useState(!!editFormId);
  const [submitting, setSubmitting] = useState(false);
  const [sports, setSports] = useState<Sport[]>([]);
  const [athletes, setAthletes] = useState<any[]>([]);

  // Form Data
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submissionDeadline, setSubmissionDeadline] = useState('');

  // Targeting
  const [targetType, setTargetType] = useState<'ALL_SPORTS' | 'SPECIFIC_SPORT'>('ALL_SPORTS');
  const [selectedSportId, setSelectedSportId] = useState<string>('');
  const [athleteSelectionType, setAthleteSelectionType] = useState<'ALL_ATHLETES' | 'SPECIFIC_ATHLETES'>('ALL_ATHLETES');
  const [selectedAthleteIds, setSelectedAthleteIds] = useState<string[]>([]);

  // Fields
  const [fields, setFields] = useState<FormFieldData[]>([]);

  useEffect(() => {
    const fetchCoachData = async () => {
      if (!user?.coachProfileId) return;
      if (!editFormId) setLoading(true);
      try {
        const profileData = await coachesApi.getProfile(user.coachProfileId);

        let sportsData: Sport[] = [];
        if (profileData.coachSports) {
          sportsData = profileData.coachSports.map((cs: any) => cs.sport);
        } else if (profileData.sport) {
          sportsData = [profileData.sport];
        }
        setSports(sportsData);

        if (editFormId) {
          const form = await formsApi.getForm(editFormId);

          setTitle(form.title);
          setDescription(form.description || '');
          if (form.submissionDeadline) {
            setSubmissionDeadline(new Date(form.submissionDeadline).toISOString().split('T')[0]);
          }

          if (form.sport) {
            setTargetType('SPECIFIC_SPORT');
            setSelectedSportId(form.sport.id);
          } else {
            setTargetType('ALL_SPORTS');
          }

          if (form.isForAllAthletes) {
            setAthleteSelectionType('ALL_ATHLETES');
          } else {
            setAthleteSelectionType('SPECIFIC_ATHLETES');
            setSelectedAthleteIds(form.targetedAthletes?.map((a: any) => a.id) || []);
          }
          if (form.fields) {
            setFields(
              form.fields
                .sort((a: any, b: any) => a.displayOrder - b.displayOrder)
                .map((f: any) => ({
                  id: f.id,
                  fieldName: f.fieldName,
                  fieldLabel: f.fieldLabel,
                  fieldType: f.fieldType,
                  isRequired: f.isRequired,
                  placeholder: f.placeholder,
                  options: f.options?.choices?.join(', ') || '',
                }))
            );
          }
        } else {
          if (sportsData.length === 1) {
            setTargetType('SPECIFIC_SPORT');
            setSelectedSportId(sportsData[0].id);
          }
        }
      } catch (err) {
        console.error('Error fetching data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCoachData();
  }, [user, editFormId]);

  useEffect(() => {
    const fetchAthletes = async () => {
      if (athleteSelectionType === 'SPECIFIC_ATHLETES' && selectedSportId) {
        try {
          const athletesData = await athletesApi.getSportAthletes(selectedSportId);
          setAthletes(athletesData);
        } catch (err) {
          console.error('Error fetching athletes', err);
        }
      }
    };
    fetchAthletes();
  }, [athleteSelectionType, selectedSportId]);

  const toggleAthleteSelection = (athleteId: string) => {
    setSelectedAthleteIds((prev) =>
      prev.includes(athleteId) ? prev.filter((id) => id !== athleteId) : [...prev, athleteId]
    );
  };

  const addField = () => {
    const newField: FormFieldData = {
      id: Math.random().toString(),
      fieldName: `field_${Date.now()}`,
      fieldLabel: 'Untitled Field',
      fieldType: 'TEXT',
      isRequired: false,
      placeholder: '',
      options: '',
    };
    setFields([...fields, newField]);
  };

  const removeField = (index: number) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const updateField = (index: number, key: keyof FormFieldData, value: any) => {
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], [key]: value };
    setFields(newFields);
  };

  const handleSubmit = async (e: React.FormEvent, status: 'DRAFT' | 'PUBLISHED' | 'draft' | 'published' = 'published') => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload: any = {
        title: title.trim(),
        description: description?.trim() || undefined,
        status: (status || 'published').toLowerCase(),
        submissionDeadline: submissionDeadline ? new Date(submissionDeadline).toISOString() : undefined,
        sportId: targetType === 'SPECIFIC_SPORT' && selectedSportId ? selectedSportId : undefined,
        isForAllAthletes: athleteSelectionType === 'ALL_ATHLETES',
        targetedAthleteIds: athleteSelectionType === 'SPECIFIC_ATHLETES' ? selectedAthleteIds : [],
        fields: fields.map((f, index) => {
          const generatedName = (f.fieldName || f.fieldLabel || `field_${index}`)
            .toLowerCase()
            .replace(/[^a-z0-9_]/g, '_')
            .replace(/_+/g, '_')
            .replace(/^_|_$/g, '') || `field_${index}`;

          const rawType = (f.fieldType || 'TEXT').toUpperCase();
          const normalizedType = rawType === 'TEXTAREA' ? 'TEXT' : rawType;

          return {
            id: f.id?.includes('.') ? undefined : f.id, // Math.random() returns "0.something"
            fieldName: generatedName,
            fieldLabel: f.fieldLabel?.trim() || `Field ${index + 1}`,
            fieldType: normalizedType,
            isRequired: Boolean(f.isRequired),
            placeholder: f.placeholder?.trim() || undefined,
            options: (normalizedType === 'SELECT' || normalizedType === 'RADIO' || normalizedType === 'CHECKBOX') && f.options
              ? { choices: f.options.split(',').map((s: string) => s.trim()).filter(Boolean) }
              : undefined,
            displayOrder: index,
          };
        }),
      };

      if (editFormId) {
        await formsApi.updateForm(editFormId, payload);
        toast.success('Form updated successfully.');
      } else {
        await formsApi.createForm(payload);
        toast.success('Form published successfully.');
      }
      navigate('/dashboard/registrations');
    } catch (err: any) {
      console.error('Error saving form', err);
      const errMsg = err?.response?.data?.message;
      if (Array.isArray(errMsg)) {
        toast.error(errMsg.join(', '));
      } else if (typeof errMsg === 'string') {
        toast.error(errMsg);
      } else {
        toast.error('Failed to save form. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return {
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
    setSelectedAthleteIds,
    toggleAthleteSelection,
    fields,
    addField,
    removeField,
    updateField,
    handleSubmit,
  };
};
