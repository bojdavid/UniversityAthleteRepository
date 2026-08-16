import * as React from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Textarea } from '../shared/Textarea';
import { Trophy, X, Lock } from 'lucide-react';
import type { CompetitionType, CompetitionCriteria, Sport } from '../../types';

interface CoachCriteriaModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingCriteria: CompetitionCriteria | null;
  form: {
    name: string;
    competitionTypeId: string;
    sportId: string;
    year: number;
    month: string;
    location: string;
    description: string;
    isActive: boolean;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
  types: CompetitionType[];
  sports: Sport[];
  isCoach: boolean;
  coachSport: Sport | null;
}

export const CoachCriteriaModal: React.FC<CoachCriteriaModalProps> = ({
  isOpen,
  onClose,
  editingCriteria,
  form,
  setForm,
  onSave,
  types,
  sports,
  isCoach,
  coachSport,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#002147] text-[#FFD700] flex items-center justify-center shadow-xs">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#002147]">
                {editingCriteria ? 'Edit Tournament Criteria' : 'New Tournament Criteria Option'}
              </h3>
              <p className="text-[11px] text-slate-500">
                {isCoach
                  ? `Configure tournament options for ${coachSport?.name || 'your assigned sport'}.`
                  : 'Configure tournament reference data across any sport.'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700 rounded-md">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Tournament / Competition Name *</label>
            <Input
              required
              placeholder="e.g. 27th NUGA Games Jos 2026"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Competition Type *</label>
              <select
                required
                value={form.competitionTypeId}
                onChange={(e) => setForm({ ...form, competitionTypeId: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#002147]"
              >
                {types.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Sport Code * {isCoach && <Lock className="w-3 h-3 inline text-slate-400 ml-1" />}
              </label>
              {isCoach && coachSport ? (
                <div className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold text-[#002147] flex items-center justify-between">
                  <span>{coachSport.name}</span>
                  <span className="text-[10px] text-emerald-700 font-extrabold uppercase">Assigned Sport</span>
                </div>
              ) : (
                <select
                  required
                  value={form.sportId}
                  onChange={(e) => setForm({ ...form, sportId: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#002147]"
                >
                  {sports.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Year *</label>
              <Input
                type="number"
                required
                min={1900}
                max={2100}
                value={form.year}
                onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Month (1 - 12)</label>
              <Input
                type="number"
                min={1}
                max={12}
                placeholder="Optional month (e.g. 4)"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Venue / Host Location</label>
            <Input
              placeholder="e.g. University Sports Complex, Jos"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description / Tournament Notes</label>
            <Textarea
              rows={3}
              placeholder="Tournament category details, qualifiers or instructions..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="isActive"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="w-4 h-4 rounded text-[#002147] focus:ring-[#002147]"
            />
            <label htmlFor="isActive" className="text-xs font-bold text-slate-700 cursor-pointer">
              Available for athletes to select in dropdown
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" size="sm" className="font-bold">
              {editingCriteria ? 'Save Changes' : 'Create Option'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
