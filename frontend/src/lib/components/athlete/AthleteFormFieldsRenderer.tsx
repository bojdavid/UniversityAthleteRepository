import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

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
  return (
    <Card>
      <CardHeader>
        <CardTitle>Please fill out the fields below</CardTitle>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-error/10 text-error p-3 rounded-md text-sm border border-error/20 mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {fields?.sort((a: any, b: any) => a.displayOrder - b.displayOrder).map((field: any) => (
            <div key={field.id} className="space-y-2">
              <label className="block text-sm font-medium text-on-surface">
                {field.fieldLabel} {field.isRequired && <span className="text-error">*</span>}
              </label>
              
              {field.fieldType === 'TEXT' && (
                <Input
                  placeholder={field.placeholder || ''}
                  value={responses[field.id] || ''}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  required={field.isRequired}
                />
              )}

              {field.fieldType === 'NUMBER' && (
                <Input
                  type="number"
                  placeholder={field.placeholder || ''}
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

              {field.fieldType === 'SELECT' && field.options?.choices && (
                <select
                  className="flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-on-surface ring-offset-background placeholder:text-on-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={responses[field.id] || ''}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  required={field.isRequired}
                >
                  <option value="">Select an option...</option>
                  {field.options.choices.map((opt: string) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              )}

              {field.fieldType === 'RADIO' && field.options?.choices && (
                <div className="space-y-2">
                  {field.options.choices.map((opt: string) => (
                    <label key={opt} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name={`radio-${field.id}`}
                        value={opt}
                        checked={responses[field.id] === opt}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        required={field.isRequired}
                        className="h-4 w-4 text-primary border-border focus:ring-primary"
                      />
                      <span className="text-sm">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {field.fieldType === 'CHECKBOX' && (
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!responses[field.id]}
                    onChange={(e) => handleChange(field.id, e.target.checked)}
                    required={field.isRequired}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                  />
                  <span className="text-sm">Yes</span>
                </label>
              )}
            </div>
          ))}

          <div className="pt-4 flex justify-end">
            <Button type="submit" isLoading={submitting}>
              {isUpdating ? 'Update Form' : 'Submit Form'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
