import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../shared/Card';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';
import { PlusCircle, Trash2, HelpCircle } from 'lucide-react';
import type { FormFieldData } from '../../../types';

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
    <Card className="rounded-3xl border border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-6 flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#002147] text-[#FFD700] flex items-center justify-center font-bold text-xs">
            3
          </div>
          <div>
            <CardTitle className="text-base font-extrabold text-[#002147]">Custom Form Questions & Fields</CardTitle>
            <p className="text-xs text-slate-500">Add questions, medical checkboxes, document fields, and questionnaire items.</p>
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={addField} className="text-xs font-bold gap-1.5 border-[#002147]/20 text-[#002147] hover:bg-[#002147]/5">
          <PlusCircle className="w-3.5 h-3.5" /> 
          <span>Add Question</span>
        </Button>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 space-y-6">
        <div className="p-4 bg-[#E4F1FF]/60 border border-[#002147]/15 rounded-2xl text-xs text-[#002147] flex items-start gap-3">
          <HelpCircle className="w-4 h-4 text-[#002147] shrink-0 mt-0.5" />
          <p>
            You can add custom questions like text inputs, long answers, multiple choice dropdowns, or single select options for your athletes.
          </p>
        </div>

        {fields.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-3xl p-6 bg-slate-50/50">
            <p className="text-sm font-semibold text-slate-600">No custom questions added yet.</p>
            <p className="text-xs text-slate-400 mt-1 mb-4">Athletes will only see standard registration fields unless you add questions.</p>
            <Button type="button" variant="outline" size="sm" onClick={addField} className="text-xs font-bold">
              Add First Question
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {fields.map((field, idx) => (
              <div key={idx} className="p-5 border border-slate-200 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-4 relative">
                <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                  <span className="text-xs font-extrabold text-[#002147] uppercase tracking-wider">
                    Question #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeField(idx)}
                    className="text-rose-500 hover:text-rose-700 text-xs font-bold flex items-center gap-1 transition-colors p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Question Label / Prompt <span className="text-red-500">*</span>
                    </label>
                    <Input
                      placeholder="e.g. Do you have any chronic medical conditions?"
                      value={field.fieldLabel}
                      onChange={(e) => updateField(idx, 'fieldLabel', e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Response Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={(field.fieldType || 'TEXT').toUpperCase()}
                      onChange={(e) => updateField(idx, 'fieldType', e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#002147]"
                    >
                      <option value="TEXT">Short Text Answer</option>
                      <option value="NUMBER">Number / Numerical Value</option>
                      <option value="DATE">Date Selection</option>
                      <option value="SELECT">Dropdown Select Menu</option>
                      <option value="CHECKBOX">Checkbox (Yes / No Confirmation)</option>
                      <option value="RADIO">Radio Buttons (Single Choice)</option>
                    </select>
                  </div>
                </div>

                {(['SELECT', 'RADIO'].includes((field.fieldType || '').toUpperCase())) && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Options (comma separated) <span className="text-rose-500">*</span>
                    </label>
                    <Input
                      placeholder="e.g. Forward, Midfielder, Defender, Goalkeeper"
                      value={field.options || ''}
                      onChange={(e) => updateField(idx, 'options', e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id={`req-${idx}`}
                    checked={field.isRequired}
                    onChange={(e) => updateField(idx, 'isRequired', e.target.checked)}
                    className="w-4 h-4 rounded text-[#002147] focus:ring-[#002147]"
                  />
                  <label htmlFor={`req-${idx}`} className="text-xs font-bold text-slate-700 cursor-pointer">
                    Mandatory Question (Athlete cannot submit form without answering)
                  </label>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
