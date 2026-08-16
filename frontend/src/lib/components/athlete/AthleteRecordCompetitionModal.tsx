import * as React from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Textarea } from '../shared/Textarea';
import { Activity, Search, X } from 'lucide-react';
import type { CompetitionCriteria, Sport } from '../../types';

interface AthleteRecordCompetitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  form: {
    name: string;
    resultPosition: string;
    resultTimeScore: string;
    year: number;
    month: string;
    location: string;
    description: string;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  compSportId: string;
  setCompSportId: (id: string) => void;
  compCriteriaId: string;
  onSelectCriteria: (id: string) => void;
  compTypeFilter: string;
  setCompTypeFilter: (val: string) => void;
  compYearFilter: string;
  setCompYearFilter: (val: string) => void;
  compSearchFilter: string;
  setCompSearchFilter: (val: string) => void;
  criteriaList: CompetitionCriteria[];
  sports: Sport[];
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const AthleteRecordCompetitionModal: React.FC<AthleteRecordCompetitionModalProps> = ({
  isOpen,
  onClose,
  form,
  setForm,
  compSportId,
  setCompSportId,
  compCriteriaId,
  onSelectCriteria,
  compTypeFilter,
  setCompTypeFilter,
  compYearFilter,
  setCompYearFilter,
  compSearchFilter,
  setCompSearchFilter,
  criteriaList,
  sports,
  submitting,
  onSubmit,
}) => {
  if (!isOpen) return null;

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 6 }, (_, i) => currentYear - i);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#002147] text-[#FFD700] flex items-center justify-center shadow-xs">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#002147]">Record Competition Participation</h3>
              <p className="text-[11px] text-slate-500">Log tournament appearances, matches, or varsity trial meets.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700 rounded-md">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Sport Division *</label>
            <select
              required
              value={compSportId}
              onChange={(e) => setCompSportId(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#002147]"
            >
              <option value="">-- Select Sport --</option>
              {sports.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-700">Tournament / Competition Criteria</label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={compTypeFilter}
                onChange={(e) => setCompTypeFilter(e.target.value)}
                className="w-full px-2.5 py-1.5 text-[11px] rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold"
              >
                <option value="">All Types (NUGA, WAUG...)</option>
                <option value="NUGA">NUGA</option>
                <option value="FISU">FISU</option>
                <option value="WAUG">WAUG</option>
                <option value="NATIONALS">Nationals</option>
                <option value="INTERFACULTY">Inter-Faculty</option>
                <option value="INTERHALL">Inter-Hall</option>
                <option value="BILATERALS">Bilaterals</option>
                <option value="OTHER">Other</option>
              </select>

              <select
                value={compYearFilter}
                onChange={(e) => setCompYearFilter(e.target.value)}
                className="w-full px-2.5 py-1.5 text-[11px] rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold"
              >
                <option value="">All Years</option>
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    Year {y}
                  </option>
                ))}
              </select>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search name..."
                  value={compSearchFilter}
                  onChange={(e) => setCompSearchFilter(e.target.value)}
                  className="w-full pl-7 pr-2 py-1.5 text-[11px] rounded-lg border border-slate-200 bg-white text-slate-700"
                />
              </div>
            </div>

            <select
              value={compCriteriaId}
              onChange={(e) => onSelectCriteria(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#002147]"
            >
              <option value="">-- Choose tournament or enter custom below --</option>
              {criteriaList.map((c) => (
                <option key={c.id} value={c.id}>
                  🏆 {c.name} ({c.year}) • {c.competitionType?.code || 'TYPE'} [{c.sport?.name || 'All Sports'}]
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Competition / Meet Name *</label>
            <Input
              required
              placeholder="e.g. 27th NUGA Games Prelims"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Result / Position</label>
              <Input
                placeholder="e.g. 1st Place, Semi-Finalist, Participant"
                value={form.resultPosition}
                onChange={(e) => setForm({ ...form, resultPosition: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Score / Time Record</label>
              <Input
                placeholder="e.g. 10.42s, 3 - 1, 75kg"
                value={form.resultTimeScore}
                onChange={(e) => setForm({ ...form, resultTimeScore: e.target.value })}
              />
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
                placeholder="e.g. 4"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Venue / Location</label>
            <Input
              placeholder="e.g. University of Lagos Sports Centre"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Notes / Description</label>
            <Textarea
              rows={3}
              placeholder="Provide event details, heat numbers, or performance notes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" size="sm" disabled={submitting} className="font-bold">
              {submitting ? 'Recording...' : 'Record Competition'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
