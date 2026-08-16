import { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';

export const useCoachRegistrations = () => {
  const [forms, setForms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchForms = async () => {
      try {
        const res = await apiClient.get('/forms/coach/my-forms');
        setForms(res.data || []);
      } catch (err) {
        console.error('Failed to fetch forms:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchForms();
  }, []);

  return { forms, loading };
};
