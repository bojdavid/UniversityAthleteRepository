import { useState, useEffect } from 'react';
import { formsApi } from '../../api';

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

        const fields = (fetchedForm.fields || []).sort((a: any, b: any) => a.displayOrder - b.displayOrder);
        fetchedForm.fields = fields;

        setForm(fetchedForm);

        const athleteResponsesMap = new Map();
        responses.forEach((r: any) => {
          if (!athleteResponsesMap.has(r.athleteProfile.id)) {
            athleteResponsesMap.set(r.athleteProfile.id, {
              athlete: r.athleteProfile,
              answers: {},
              submittedAt: r.createdAt,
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
      const headers = ['First Name', 'Last Name', 'Matric Number', 'Submission Date'];
      form.fields.forEach((f: any) => headers.push(f.fieldLabel));

      const csvRows = [headers.join(',')];

      responsesData.forEach((row) => {
        const line = [
          `"${row.athlete.firstName || ''}"`,
          `"${row.athlete.lastName || ''}"`,
          `"${row.athlete.matricNumber || ''}"`,
          `"${new Date(row.submittedAt).toLocaleDateString()}"`,
        ];

        form.fields.forEach((f: any) => {
          const ans = row.answers[f.id] || '';
          line.push(`"${String(ans).replace(/"/g, '""')}"`);
        });

        csvRows.push(line.join(','));
      });

      const csvBlob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(csvBlob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `${form.title.replace(/\s+/g, '_')}_Responses.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Error exporting CSV:', err);
    } finally {
      setExporting(false);
    }
  };

  const filteredResponses = responsesData.filter((row) => {
    const term = searchTerm.toLowerCase();
    const name = `${row.athlete.firstName} ${row.athlete.lastName}`.toLowerCase();
    const matric = (row.athlete.matricNumber || '').toLowerCase();
    return name.includes(term) || matric.includes(term);
  });

  return {
    loading,
    form,
    responsesData,
    searchTerm,
    setSearchTerm,
    exporting,
    filteredResponses,
    handleExportCsv,
  };
};
