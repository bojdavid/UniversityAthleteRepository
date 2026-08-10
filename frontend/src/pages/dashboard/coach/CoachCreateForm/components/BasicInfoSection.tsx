import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../../../lib/components/common/Card';
import { Input } from '../../../../../lib/components/common/Input';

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
    <Card>
      <CardHeader>
        <CardTitle>Basic Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Form Title *</label>
          <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. 2026 Season Liability Waiver" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea 
            className="w-full flex min-h-[80px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            value={description} 
            onChange={e => setDescription(e.target.value)} 
            placeholder="Instructions for athletes..." 
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Submission Deadline (Optional)</label>
          <Input type="date" value={submissionDeadline} onChange={e => setSubmissionDeadline(e.target.value)} />
        </div>
      </CardContent>
    </Card>
  );
};
