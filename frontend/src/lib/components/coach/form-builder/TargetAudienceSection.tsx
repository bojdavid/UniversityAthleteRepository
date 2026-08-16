import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../shared/Card';
import type { Sport } from '../../../types';
import { Users, Trophy, Check } from 'lucide-react';

interface TargetAudienceSectionProps {
  sports: Sport[];
  athletes: any[];
  targetType: 'ALL_SPORTS' | 'SPECIFIC_SPORT';
  setTargetType: (value: 'ALL_SPORTS' | 'SPECIFIC_SPORT') => void;
  selectedSportId: string;
  setSelectedSportId: (value: string) => void;
  athleteSelectionType: 'ALL_ATHLETES' | 'SPECIFIC_ATHLETES';
  setAthleteSelectionType: (value: 'ALL_ATHLETES' | 'SPECIFIC_ATHLETES') => void;
  selectedAthleteIds: string[];
  toggleAthleteSelection: (id: string) => void;
}

export const TargetAudienceSection: React.FC<TargetAudienceSectionProps> = ({
  sports,
  athletes,
  targetType,
  setTargetType,
  selectedSportId,
  setSelectedSportId,
  athleteSelectionType,
  setAthleteSelectionType,
  selectedAthleteIds,
  toggleAthleteSelection,
}) => {
  return (
    <Card className="rounded-3xl border border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#002147] text-[#FFD700] flex items-center justify-center font-bold text-xs">
            2
          </div>
          <div>
            <CardTitle className="text-base font-extrabold text-[#002147]">Target Audience & Sport Division</CardTitle>
            <p className="text-xs text-slate-500">Configure which sports and varsity student athletes are required to complete this form.</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Sport Assignment <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setTargetType('ALL_SPORTS')}
              className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                targetType === 'ALL_SPORTS'
                  ? 'border-[#002147] bg-[#E4F1FF]/30 ring-2 ring-[#002147]'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${targetType === 'ALL_SPORTS' ? 'bg-[#002147] text-white' : 'bg-slate-100 text-slate-600'}`}>
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#002147] block">All Sporting Codes</span>
                <span className="text-xs text-slate-500 mt-0.5 block">Every registered varsity student-athlete across the university.</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTargetType('SPECIFIC_SPORT')}
              className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                targetType === 'SPECIFIC_SPORT'
                  ? 'border-[#002147] bg-[#E4F1FF]/30 ring-2 ring-[#002147]'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${targetType === 'SPECIFIC_SPORT' ? 'bg-[#002147] text-white' : 'bg-slate-100 text-slate-600'}`}>
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#002147] block">Specific Sport Squad</span>
                <span className="text-xs text-slate-500 mt-0.5 block">Target athletes belonging to an individual sport division.</span>
              </div>
            </button>
          </div>
        </div>

        {targetType === 'SPECIFIC_SPORT' && (
          <div className="animate-in fade-in duration-200">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Sport Division <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedSportId}
              onChange={(e) => setSelectedSportId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#002147]"
              required
            >
              <option value="">-- Choose Sport --</option>
              {sports.map((sport) => (
                <option key={sport.id} value={sport.id}>
                  {sport.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {targetType === 'SPECIFIC_SPORT' && selectedSportId && (
          <div className="space-y-4 pt-4 border-t border-slate-100 animate-in fade-in duration-200">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Athlete Filtering
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="athleteSelection"
                  checked={athleteSelectionType === 'ALL_ATHLETES'}
                  onChange={() => setAthleteSelectionType('ALL_ATHLETES')}
                  className="w-4 h-4 text-[#002147]"
                />
                <span className="text-xs font-bold text-slate-700">All Squad Athletes in this Sport</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="athleteSelection"
                  checked={athleteSelectionType === 'SPECIFIC_ATHLETES'}
                  onChange={() => setAthleteSelectionType('SPECIFIC_ATHLETES')}
                  className="w-4 h-4 text-[#002147]"
                />
                <span className="text-xs font-bold text-slate-700">Select Specific Athletes</span>
              </label>
            </div>

            {athleteSelectionType === 'SPECIFIC_ATHLETES' && (
              <div className="mt-3 border border-slate-200 rounded-2xl p-4 bg-slate-50/50 max-h-60 overflow-y-auto space-y-2">
                {athletes.length === 0 ? (
                  <p className="text-xs text-slate-400">No athletes registered under this sport yet.</p>
                ) : (
                  athletes.map((athlete) => {
                    const isSelected = selectedAthleteIds.includes(athlete.id);
                    return (
                      <div
                        key={athlete.id}
                        onClick={() => toggleAthleteSelection(athlete.id)}
                        className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#E4F1FF] border-[#002147]/30 text-[#002147]'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-5 h-5 rounded-md flex items-center justify-center border ${isSelected ? 'bg-[#002147] border-[#002147] text-white' : 'border-slate-300 bg-white'}`}>
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="text-xs font-bold">{athlete.firstName} {athlete.lastName}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">#{athlete.matricNumber || 'N/A'}</span>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
