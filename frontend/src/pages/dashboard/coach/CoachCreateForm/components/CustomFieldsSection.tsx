import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../../../lib/components/common/Card';
import { Button } from '../../../../../lib/components/common/Button';
import { Input } from '../../../../../lib/components/common/Input';
import { PlusCircle, Trash2 } from 'lucide-react';
import type { FormFieldData } from '../../../../../lib/types';

interface CustomFieldsSectionProps {
  fields: FormFieldData[];
  addField: () => void;
  removeField: (index: number) => void;
  updateField: (index: number, key: keyof FormFieldData, value: any) => void;
}

export const CustomFieldsSection: React.FC<CustomFieldsSectionProps> = ({
  fields,
  addField,
  removeField,
  updateField,
}) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Custom Fields</CardTitle>
        <Button type="button" variant="outline" size="sm" onClick={addField} className="flex items-center gap-1">
          <PlusCircle className="w-4 h-4" /> Add Field
        </Button>
      </CardHeader>
      <CardContent>
        <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-md text-sm text-primary">
          <strong>Note:</strong> Athlete details including Name, Email, Matric Number, Faculty, Department, and Phone Number are automatically captured when an athlete responds. You only need to add fields for specific information required for this form.
        </div>
        {fields.length === 0 ? (
          <div className="text-center py-8 text-on-surface-muted bg-surface rounded border border-dashed border-border">
            No custom fields added. Click 'Add Field' to start building your form.
          </div>
        ) : (
          <div className="space-y-6">
            {fields.map((field, idx) => (
              <div key={idx} className="relative p-4 border border-border rounded-lg bg-surface flex flex-col gap-4">
                {!field.id && (
                  <button type="button" onClick={() => removeField(idx)} className="absolute top-2 right-2 text-error hover:bg-error/10 p-1 rounded">
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-8">
                  <div>
                    <label className="block text-xs font-medium mb-1">Field Label (Question) *</label>
                    <Input 
                      value={field.fieldLabel} 
                      onChange={(e) => {
                        updateField(idx, 'fieldLabel', e.target.value);
                        // Auto-generate a fieldName if empty
                        if (!field.fieldName) {
                          updateField(idx, 'fieldName', e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '_'));
                        }
                      }} 
                      placeholder="e.g. Emergency Contact Name" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Field Name (Internal Key) *</label>
                    <Input 
                      value={field.fieldName} 
                      onChange={(e) => updateField(idx, 'fieldName', e.target.value)} 
                      placeholder="e.g. emergency_contact" 
                      required 
                      disabled={!!field.id}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Input Type</label>
                    <select 
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm"
                      value={field.fieldType}
                      onChange={(e) => updateField(idx, 'fieldType', e.target.value)}
                    >
                      <option value="TEXT">Short Text</option>
                      <option value="NUMBER">Number</option>
                      <option value="DATE">Date</option>
                      <option value="SELECT">Dropdown Selection</option>
                      <option value="CHECKBOX">Checkbox (Yes/No)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium mb-1">Placeholder</label>
                    <Input 
                      value={field.placeholder || ''} 
                      onChange={(e) => updateField(idx, 'placeholder', e.target.value)} 
                      placeholder="Placeholder text (optional)" 
                    />
                  </div>
                </div>

                {field.fieldType === 'SELECT' && (
                  <div>
                    <label className="block text-xs font-medium mb-1">Dropdown Options (Comma separated) *</label>
                    <Input 
                      value={field.options || ''} 
                      onChange={(e) => updateField(idx, 'options', e.target.value)} 
                      placeholder="e.g. Option 1, Option 2, Option 3" 
                      required={field.fieldType === 'SELECT'}
                    />
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    id={`req-${idx}`}
                    checked={field.isRequired}
                    onChange={(e) => updateField(idx, 'isRequired', e.target.checked)}
                    className="w-4 h-4 text-primary rounded"
                  />
                  <label htmlFor={`req-${idx}`} className="text-sm cursor-pointer">This field is required</label>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
