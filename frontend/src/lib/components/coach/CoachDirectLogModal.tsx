import * as React from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Activity, X } from 'lucide-react';
import type { CompetitionCriteria, Sport, MedalResultType } from '../../types';

interface CoachDirectLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  directLogType: 'competition' | 'achievement';
  form: {
    athleteProfileId: string;
    sportId: string;
    competitionCriteriaId: string;
    name: string;
    title: string;
    medalResult: MedalResultType;
    resultPosition: string;
    resultTimeScore: string;
    year: number;
    month: string;
    location: string;
    issuer: string;
    description: string;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onSelectCriteria: (id: string) => void;
  athletes: any[];
  criteriaList: CompetitionCriteria[];
  sports: Sport[];
  isCoach: boolean;
  coachSport: Sport | null;
}

export const CoachDirectLogModal: React.FC<CoachDirectLogModalProps> = ({
  isOpen,
  onClose,
  directLogType,
  form,
  setForm,
  submitting,
  onSubmit,
  onSelectCriteria,
  athletes,
  criteriaList,
  sports,
  isCoach,
  coachSport,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#002147] text-[#FFD700] flex items-center justify-center shadow-xs">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#002147]">
                {directLogType === 'competition' ? 'Log Competition for Athlete' : 'Award Achievement to Athlete'}
              </h3>
              <p className="text-[11px] text-slate-500">Direct coach entry automatically approved on the athlete profile.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700 rounded-md">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Select Squad Athlete *</label>
            <select
              required
              value={form.athleteProfileId}
              onChange={(e) => setForm({ ...form, athleteProfileId: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-bold text-[#002147] focus:outline-none focus:ring-1 focus:ring-[#002147]"
            >
              <option value="">-- Choose Athlete from Roster --</option>
              {athletes.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.firstName} {a.lastName} (#{a.matricNumber || 'Matric'})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Tournament Option (Criteria)</label>
            <select
              value={form.competitionCriteriaId}
              onChange={(e) => onSelectCriteria(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#002147]"
            >
              <option value="">-- Choose tournament criteria or enter custom details below --</option>
              {criteriaList.map((c) => (
                <option key={c.id} value={c.id}>
                  🏆 {c.name} ({c.year}) • {c.competitionType?.code} [{c.sport?.name}]
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sport *</label>
              {isCoach && coachSport ? (
                <div className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 font-bold text-[#002147]">
                  {coachSport.name}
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

            {directLogType === 'achievement' ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Medal Awarded *</label>
                <select
                  required
                  value={form.medalResult}
                  onChange={(e) => setForm({ ...form, medalResult: e.target.value as MedalResultType })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-bold text-slate-800"
                >
                  <option value="gold">🥇 Gold Medal</option>
                  <option value="silver">🥈 Silver Medal</option>
                  <option value="bronze">🥉 Bronze Medal</option>
                  <option value="participated">🏅 Participant</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Result / Position</label>
                <Input
                  placeholder="e.g. 1st Place, Finalist"
                  value={form.resultPosition}
                  onChange={(e) => setForm({ ...form, resultPosition: e.target.value })}
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {directLogType === 'competition' ? 'Competition Name *' : 'Achievement Title *'}
            </label>
            <Input
              required
              placeholder={directLogType === 'competition' ? 'e.g. NUGA 2026 100m Dash' : 'e.g. Gold Medal - NUGA 2026 100m'}
              value={directLogType === 'competition' ? form.name : form.title}
              onChange={(e) =>
                directLogType === 'competition'
                  ? setForm({ ...form, name: e.target.value })
                  : setForm({ ...form, title: e.target.value })
              }
            />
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
              <label className="block text-xs font-bold text-slate-700 mb-1">Month</label>
              <Input
                type="number"
                min={1}
                max={12}
                placeholder="e.g. 4"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" size="sm" disabled={submitting} className="font-bold">
              {submitting ? 'Saving...' : 'Save & Cleared'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
