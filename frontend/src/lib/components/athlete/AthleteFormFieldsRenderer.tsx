import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { AlertCircle, Send } from 'lucide-react';

interface AthleteFormFieldsRendererProps {
  fields: any[];
  responses: Record<string, any>;
  handleChange: (fieldId: string, value: any) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isUpdating: boolean;
  submitting: boolean;
  error?: string;
}

export const AthleteFormFieldsRenderer: React.FC<AthleteFormFieldsRendererProps> = ({
  fields,
  responses,
  handleChange,
  handleSubmit,
  isUpdating,
  submitting,
  error
}) => {
  const getChoices = (field: any): string[] => {
    if (!field.options) return [];
    if (Array.isArray(field.options)) return field.options;
    if (Array.isArray(field.options.choices)) return field.options.choices;
    if (typeof field.options === 'string') {
      return field.options.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
    return [];
  };

  return (
    <Card className="rounded-3xl border border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-6">
        <CardTitle className="text-base font-extrabold text-[#002147]">
          Required Questionnaire Responses
        </CardTitle>
        <p className="text-xs text-slate-500 mt-0.5">Please provide accurate information for institutional compliance records.</p>
      </CardHeader>
      
      <CardContent className="p-6 sm:p-8">
        {error && (
          <div className="bg-rose-50 text-rose-700 p-4 rounded-2xl text-xs font-semibold border border-rose-200 mb-6 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {(!fields || fields.length === 0) ? (
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center text-xs text-slate-500">
              No additional custom questions required for this form. You can proceed directly with submission.
            </div>
          ) : (
            fields
              ?.sort((a: any, b: any) => (a.displayOrder || 0) - (b.displayOrder || 0))
              .map((field: any, idx: number) => {
                const choices = getChoices(field);

                return (
                  <div key={field.id || idx} className="space-y-2 p-5 bg-slate-50/70 rounded-2xl border border-slate-100">
                    <label className="block text-xs font-bold text-[#002147] uppercase tracking-wider">
                      {field.fieldLabel} {field.isRequired && <span className="text-rose-500">*</span>}
                    </label>
                    
                    {field.fieldType === 'TEXT' && (
                      <Input
                        placeholder={field.placeholder || 'Your response...'}
                        value={responses[field.id] || ''}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        required={field.isRequired}
                      />
                    )}

                    {field.fieldType === 'NUMBER' && (
                      <Input
                        type="number"
                        placeholder={field.placeholder || '0'}
                        value={responses[field.id] || ''}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        required={field.isRequired}
                      />
                    )}

                    {field.fieldType === 'DATE' && (
                      <Input
                        type="date"
                        value={responses[field.id] || ''}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        required={field.isRequired}
                      />
                    )}

                    {field.fieldType === 'SELECT' && (
                      <select
                        className="w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#002147]/20 focus:border-[#002147]"
                        value={responses[field.id] || ''}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        required={field.isRequired}
                      >
                        <option value="">Select an option...</option>
                        {choices.map((opt: string) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}

                    {field.fieldType === 'CHECKBOX' && (
                      <label className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!responses[field.id]}
                          onChange={(e) => handleChange(field.id, e.target.checked)}
                          required={field.isRequired}
                          className="w-4 h-4 rounded text-[#002147] accent-[#002147]"
                        />
                        <span className="text-xs font-semibold text-slate-700">I confirm / agree to this requirement</span>
                      </label>
                    )}
                  </div>
                );
              })
          )}

          <div className="pt-4 flex justify-end">
            <Button 
              type="submit" 
              variant="accent"
              isLoading={submitting}
              className="text-xs font-bold gap-1.5 shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>{isUpdating ? 'Update Clearance Record' : 'Submit Clearance Form'}</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

