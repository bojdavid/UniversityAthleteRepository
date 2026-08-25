import { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const useAthleteForm = (id: string | undefined) => {
  const navigate = useNavigate();
  const [form, setForm] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        if (!id) return;
        const [formRes, responsesRes] = await Promise.all([
          apiClient.get(`/forms/${id}`),
          apiClient.get(`/forms/${id}/responses`),
        ]);
        setForm(formRes.data);

        if (responsesRes.data && Object.keys(responsesRes.data).length > 0) {
          setResponses(responsesRes.data);
          setIsUpdating(true);
        }
      } catch (err) {
        console.error('Error fetching form details:', err);
        toast.error('Failed to load form details.');
      } finally {
        setLoading(false);
      }
    };
    fetchForm();
  }, [id]);

  const handleChange = (fieldId: string, value: any) => {
    setResponses((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    if (form?.fields) {
      for (const field of form.fields) {
        if (field.isRequired && (responses[field.id] === undefined || responses[field.id] === '')) {
          toast.error(`Field "${field.fieldLabel}" is required.`);
          setSubmitting(false);
          return;
        }
      }
    }

    try {
      await apiClient.post(`/forms/${id}/submit`, { responses });
      toast.success('Form submitted successfully!');
      navigate('/dashboard/forms');
    } catch (err: any) {
      console.error('Error submitting form:', err);
      toast.error(err.response?.data?.message || 'Failed to submit form.');
    } finally {
      setSubmitting(false);
    }
  };

  return {
    form,
    loading,
    submitting,
    responses,
    isUpdating,
    handleChange,
    handleSubmit,
  };
};
