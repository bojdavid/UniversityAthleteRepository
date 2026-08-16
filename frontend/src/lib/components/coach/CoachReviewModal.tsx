import * as React from 'react';
import { Button } from '../shared/Button';
import { Textarea } from '../shared/Textarea';
import { MedalBadge } from '../shared/MedalBadge';
import { ShieldCheck, CheckCircle2, AlertCircle, XCircle, X } from 'lucide-react';
import type { ReviewStatusType } from '../../types';

interface CoachReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  reviewingItem: { item: any; type: 'achievement' | 'competition' } | null;
  decision: ReviewStatusType;
  setDecision: (val: ReviewStatusType) => void;
  comments: string;
  setComments: (val: string) => void;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const CoachReviewModal: React.FC<CoachReviewModalProps> = ({
  isOpen,
  onClose,
  reviewingItem,
  decision,
  setDecision,
  comments,
  setComments,
  submitting,
  onSubmit,
}) => {
  if (!isOpen || !reviewingItem) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#002147]">
                Review {reviewingItem.type === 'achievement' ? 'Achievement Submission' : 'Competition Record'}
              </h3>
              <p className="text-[11px] text-slate-500">Authenticate varsity tournament results & medal honors.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700 rounded-md">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-500">Athlete:</span>
            <span className="font-bold text-slate-800">
              {`${reviewingItem.item.athleteProfile?.firstName || ''} ${reviewingItem.item.athleteProfile?.lastName || ''}`}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Record Title:</span>
            <span className="font-bold text-[#002147]">{reviewingItem.item.title || reviewingItem.item.name}</span>
          </div>
          {reviewingItem.item.medalResult && (
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Medal:</span>
              <MedalBadge result={reviewingItem.item.medalResult} size="sm" />
            </div>
          )}
          {reviewingItem.item.resultPosition && (
            <div className="flex justify-between">
              <span className="text-slate-500">Position / Place:</span>
              <span className="font-bold text-slate-800">{reviewingItem.item.resultPosition}</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700">Verification Decision *</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setDecision('approved')}
              className={`p-3 rounded-xl border text-center transition-all ${
                decision === 'approved'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-extrabold shadow-2xs'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <span className="text-xs block">Approve</span>
            </button>

            <button
              type="button"
              onClick={() => setDecision('returned_for_correction')}
              className={`p-3 rounded-xl border text-center transition-all ${
                decision === 'returned_for_correction'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-extrabold shadow-2xs'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <AlertCircle className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <span className="text-xs block">Needs Fix</span>
            </button>

            <button
              type="button"
              onClick={() => setDecision('rejected')}
              className={`p-3 rounded-xl border text-center transition-all ${
                decision === 'rejected'
                  ? 'border-rose-600 bg-rose-50 text-rose-900 font-extrabold shadow-2xs'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <XCircle className="w-5 h-5 text-rose-600 mx-auto mb-1" />
              <span className="text-xs block">Reject</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Coach / Reviewer Remarks (Optional)</label>
            <Textarea
              rows={3}
              placeholder="e.g. Verified against official scoresheet."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="accent" size="sm" onClick={onSubmit} disabled={submitting} className="font-bold">
            {submitting ? 'Submitting...' : 'Confirm Decision'}
          </Button>
        </div>
      </div>
    </div>
  );
};
