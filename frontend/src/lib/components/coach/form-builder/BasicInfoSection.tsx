import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../shared/Card';
import { Input } from '../../shared/Input';
import { Textarea } from '../../shared/Textarea';

interface BasicInfoSectionProps {
  title: string;
  setTitle: (value: string) => void;
  description: string;
  setDescription: (value: string) => void;
  submissionDeadline: string;
  setSubmissionDeadline: (value: string) => void;
}

export const BasicInfoSection: React.FC<BasicInfoSectionProps> = ({
  title,
  setTitle,
  description,
  setDescription,
  submissionDeadline,
  setSubmissionDeadline,
}) => {
  return (
    <Card className="rounded-3xl border border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-6">
        <CardTitle className="text-base font-extrabold text-[#002147]">1. Basic Form Information</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Form Title <span className="text-red-500">*</span>
          </label>
          <Input
            placeholder="e.g. NUGA 2026 Trial Registration & Medical Declaration"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Instructions / Description
          </label>
          <Textarea
            placeholder="Provide context, required documents, or instructions for your athletes..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Submission Deadline
          </label>
          <Input
            type="datetime-local"
            value={submissionDeadline}
            onChange={(e) => setSubmissionDeadline(e.target.value)}
            className="w-full sm:w-auto"
          />
        </div>
      </CardContent>
    </Card>
  );
};
