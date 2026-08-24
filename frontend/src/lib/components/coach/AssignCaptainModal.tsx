import * as React from 'react';
import { Shield, AlertTriangle, Loader2, X } from 'lucide-react';
import { Button } from '../shared/Button';
import type { AthleteProfile, CaptainHistory } from '../../types';

interface AssignCaptainModalProps {
  athlete: AthleteProfile;
  sportName: string;
  currentCaptains: CaptainHistory[];
  onConfirm: () => void;
  onCancel: () => void;
  submitting: boolean;
  error?: string | null;
}

export const AssignCaptainModal: React.FC<AssignCaptainModalProps> = ({
  athlete,
  sportName,
  currentCaptains,
  onConfirm,
  onCancel,
  submitting,
  error,
}) => {
  const fullName = `${athlete.firstName} ${athlete.lastName}`.trim();
  const initials = fullName.charAt(0).toUpperCase();
  const existingCaptainNames = currentCaptains
    .map((c) => `${c.athleteProfile?.firstName} ${c.athleteProfile?.lastName}`.trim())
    .filter(Boolean);

  // Trap focus and support Escape key
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onCancel();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onCancel, submitting]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assign-captain-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#002147]/60 backdrop-blur-sm"
        onClick={!submitting ? onCancel : undefined}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">

        {/* Header bar */}
        <div className="bg-[#002147] px-6 pt-6 pb-5 relative">
          <button
            onClick={onCancel}
            disabled={submitting}
            aria-label="Close"
            className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFD700] flex items-center justify-center shadow">
              <Shield className="w-5 h-5 text-[#002147]" />
            </div>
            <div>
              <h2 id="assign-captain-title" className="text-base font-extrabold text-white leading-tight">
                Appoint Team Captain
              </h2>
              <p className="text-xs text-white/60 mt-0.5">{sportName}</p>
            </div>
          </div>
        </div>

        <div className="px-6 pt-5 pb-6 space-y-5">
          {/* Athlete identity card */}
          <div className="flex items-center gap-4 bg-slate-50 rounded-2xl border border-slate-100 p-4">
            <div className="w-14 h-14 rounded-2xl bg-[#002147] text-white flex items-center justify-center font-extrabold text-xl overflow-hidden shrink-0 shadow-sm">
              {athlete.profilePhoto || athlete.profileImageUrl ? (
                <img
                  src={athlete.profilePhoto ?? athlete.profileImageUrl}
                  alt={fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-sm text-[#002147] truncate">{fullName}</p>
              <p className="text-xs font-mono text-slate-500 mt-0.5">
                #{athlete.matricNumber ?? 'Pending'}
              </p>
              {existingCaptainNames.length > 0 && (
                <p className="text-[11px] text-slate-500 mt-1.5 leading-snug">
                  Will join{' '}
                  <span className="font-semibold text-[#002147]">
                    {existingCaptainNames.join(' & ')}
                  </span>{' '}
                  as co-captain.
                </p>
              )}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-800 leading-relaxed space-y-1">
              <p className="font-bold text-amber-900">Captain permissions</p>
              <p>
                This athlete will be able to <strong>approve competition records</strong>, log records on behalf of squad members,
                manage registration form responses, and access squad analytics —
                identical to your own access.
              </p>
              <p className="text-amber-700">
                They <strong>cannot</strong> assign or revoke captains. All actions they take are visible to you.
              </p>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              size="sm"
              onClick={onCancel}
              disabled={submitting}
              className="flex-1 text-xs font-bold"
            >
              Cancel
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={onConfirm}
              disabled={submitting}
              className="flex-1 text-xs font-bold"
              id="confirm-assign-captain-btn"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                  Appointing…
                </>
              ) : (
                <>
                  <Shield className="w-3.5 h-3.5 mr-1.5" />
                  Confirm Appointment
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
