import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { coachesApi, formsApi, athletesApi } from '../api';
import { useAuthStore } from '../stores/authStore';
import type { FormFieldData, Sport } from '../types';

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
            setFields(form.fields.sort((a: any, b: any) => a.displayOrder - b.displayOrder).map((f: any) => ({
              id: f.id,
              fieldName: f.fieldName,
              fieldLabel: f.fieldLabel,
              fieldType: f.fieldType,
              isRequired: f.isRequired,
              placeholder: f.placeholder,
              options: f.options?.choices?.join(', ') || ''
            })));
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
  }, [selectedSportId, athleteSelectionType]);

  const addField = () => {
    setFields([...fields, { fieldName: '', fieldLabel: '', fieldType: 'TEXT', isRequired: false }]);
  };

  const removeField = (index: number) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const updateField = (index: number, key: keyof FormFieldData, value: any) => {
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], [key]: value };
    setFields(newFields);
  };

  const toggleAthleteSelection = (id: string) => {
    if (selectedAthleteIds.includes(id)) {
      setSelectedAthleteIds(selectedAthleteIds.filter(aId => aId !== id));
    } else {
      setSelectedAthleteIds([...selectedAthleteIds, id]);
    }
  };

  const handleSubmit = async (e: React.FormEvent, status: 'DRAFT' | 'PUBLISHED') => {
    e.preventDefault();
    if (!title) return alert('Title is required');
    if (targetType === 'SPECIFIC_SPORT' && !selectedSportId) return alert('Please select a sport');
    
    // Validate custom fields
    if (fields.length > 0) {
      const invalidField = fields.find(f => !f.fieldName || !f.fieldLabel);
      if (invalidField) return alert('All custom fields must have a name and a label');
    }
    
    setSubmitting(true);
    try {
      const payload: any = {
        coachProfileId: user?.coachProfileId,
        title,
        description,
        isForAllAthletes: athleteSelectionType === 'ALL_ATHLETES',
        status: status.toLowerCase(),
      };

      if (submissionDeadline) {
        payload.submissionDeadline = new Date(submissionDeadline).toISOString();
      }

      if (targetType === 'SPECIFIC_SPORT') {
        payload.sportId = selectedSportId;
      }

      if (athleteSelectionType === 'SPECIFIC_ATHLETES') {
        payload.targetAthleteIds = selectedAthleteIds;
      }

      if (fields.length > 0) {
        payload.fields = fields.map((f, index) => {
          const fieldPayload: any = { ...f, displayOrder: index };
          
          if (f.fieldType === 'SELECT' && f.options && typeof f.options === 'string') {
            const optsArray = f.options.split(',').map((o: string) => o.trim()).filter(Boolean);
            fieldPayload.options = { choices: optsArray };
          } else {
            delete fieldPayload.options;
          }

          if (!fieldPayload.placeholder) delete fieldPayload.placeholder;
          if (!fieldPayload.helpText) delete fieldPayload.helpText;
          
          return fieldPayload;
        });
      }

      if (editFormId) {
        await formsApi.updateForm(editFormId, payload);
        alert('Form updated successfully!');
      } else {
        await formsApi.createForm(payload);
        alert('Form created successfully!');
      }
      navigate('/dashboard/registrations');
    } catch (err: any) {
      console.error('Failed to save form:', err.response?.data || err);
      alert(`Failed to save form: ${err.response?.data?.message || err.message}`);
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
    toggleAthleteSelection,
    fields,
    addField,
    removeField,
    updateField,
    handleSubmit
  };
};
