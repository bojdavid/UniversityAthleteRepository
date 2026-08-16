import { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';

export const useAthleteForms = () => {
  const [pendingForms, setPendingForms] = useState<any[]>([]);
  const [submittedForms, setSubmittedForms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchForms = async () => {
      try {
        const res = await apiClient.get('/forms/athlete/assigned');
        const allForms = res.data || [];
        setPendingForms(allForms.filter((f: any) => !f.isSubmitted));
        setSubmittedForms(allForms.filter((f: any) => f.isSubmitted));
      } catch (err) {
        console.error('Error fetching athlete forms:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchForms();
  }, []);

  return { pendingForms, submittedForms, loading };
};
