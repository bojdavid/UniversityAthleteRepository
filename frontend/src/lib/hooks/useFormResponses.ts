import { useState, useEffect } from 'react';
import { formsApi } from '../api';

export const useFormResponses = (formId: string | undefined) => {
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<any>(null);
  const [responsesData, setResponsesData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    const fetchResponses = async () => {
      try {
        if (!formId) return;
        const res = await formsApi.exportFormResponses(formId);
        const { form: fetchedForm, responses } = res;
        
        // Build fields array sorted by displayOrder
        const fields = (fetchedForm.fields || []).sort((a: any, b: any) => a.displayOrder - b.displayOrder);
        fetchedForm.fields = fields;
        
        setForm(fetchedForm);

        // Group responses by athlete
        const athleteResponsesMap = new Map();
        responses.forEach((r: any) => {
          if (!athleteResponsesMap.has(r.athleteProfile.id)) {
            athleteResponsesMap.set(r.athleteProfile.id, {
              athlete: r.athleteProfile,
              answers: {},
              submittedAt: r.createdAt
            });
          }
          
          let val = r.value;
          try {
            val = JSON.parse(r.value);
            if (Array.isArray(val)) val = val.join(', ');
          } catch {
            // not JSON
          }
          athleteResponsesMap.get(r.athleteProfile.id).answers[r.formField.id] = val;
        });

        const rows = Array.from(athleteResponsesMap.values());
        setResponsesData(rows);
      } catch (err) {
        console.error('Failed to fetch responses:', err);
      } finally {
        setLoading(false);
      }
    };

    if (formId) {
      fetchResponses();
    }
  }, [formId]);

  const handleExportCsv = () => {
    if (!form || responsesData.length === 0) return;
    setExporting(true);
    try {
      const headers = ['Athlete Name', 'Email', 'Matric Number', 'Faculty', 'Department', 'Phone Number', 'Submitted At', ...form.fields.map((f: any) => f.fieldLabel)];
      
      const csvRows = [];
      csvRows.push(headers.map(h => `"${h.replace(/"/g, '""')}"`).join(','));

      responsesData.forEach((data) => {
        const row = [
          `"${data.athlete.firstName} ${data.athlete.lastName}"`,
          `"${data.athlete.user?.email || ''}"`,
          `"${data.athlete.matricNumber || ''}"`,
          `"${data.athlete.faculty?.name || ''}"`,
          `"${data.athlete.department?.name || ''}"`,
          `"${data.athlete.phoneNumber || ''}"`,
          `"${new Date(data.submittedAt).toLocaleString()}"`
        ];
        
        form.fields.forEach((f: any) => {
          const ans = data.answers[f.id] || '';
          row.push(`"${String(ans).replace(/"/g, '""')}"`);
        });
        
        csvRows.push(row.join(','));
      });

      const csvString = csvRows.join('\n');
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${form.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_responses.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Failed to export responses:', err);
      alert('Failed to export responses.');
    } finally {
      setExporting(false);
    }
  };

  const filteredResponses = responsesData.filter(row => {
    const fullName = `${row.athlete.firstName} ${row.athlete.lastName}`.toLowerCase();
    const email = (row.athlete.user?.email || '').toLowerCase();
    const search = searchTerm.toLowerCase();
    return fullName.includes(search) || email.includes(search);
  });

  return {
    loading,
    form,
    responsesData,
    filteredResponses,
    searchTerm,
    setSearchTerm,
    exporting,
    handleExportCsv
  };
};
