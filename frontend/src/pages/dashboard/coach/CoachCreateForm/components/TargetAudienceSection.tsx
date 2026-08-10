import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../../../lib/components/common/Card';
import type { Sport } from '../../../../../lib/types';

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
    <Card>
      <CardHeader>
        <CardTitle>Target Audience</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-3">Which sport is this for?</label>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="targetType" 
                checked={targetType === 'ALL_SPORTS'} 
                onChange={() => setTargetType('ALL_SPORTS')}
                className="w-4 h-4 text-primary"
              />
              <span>All Sports I Manage</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="targetType" 
                checked={targetType === 'SPECIFIC_SPORT'} 
                onChange={() => setTargetType('SPECIFIC_SPORT')}
                className="w-4 h-4 text-primary"
              />
              <span>A Specific Sport</span>
            </label>
          </div>
          
          {targetType === 'SPECIFIC_SPORT' && (
            <div className="mt-4">
              <select 
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm"
                value={selectedSportId}
                onChange={(e) => setSelectedSportId(e.target.value)}
                required
              >
                <option value="">Select a sport...</option>
                {sports.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {targetType === 'SPECIFIC_SPORT' && selectedSportId && (
          <div className="pt-4 border-t border-border">
            <label className="block text-sm font-medium mb-3">Which athletes should fill this out?</label>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="athleteTarget" 
                  checked={athleteSelectionType === 'ALL_ATHLETES'} 
                  onChange={() => setAthleteSelectionType('ALL_ATHLETES')}
                  className="w-4 h-4 text-primary"
                />
                <span>All Athletes in Sport</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="athleteTarget" 
                  checked={athleteSelectionType === 'SPECIFIC_ATHLETES'} 
                  onChange={() => setAthleteSelectionType('SPECIFIC_ATHLETES')}
                  className="w-4 h-4 text-primary"
                />
                <span>Specific Athletes</span>
              </label>
            </div>

            {athleteSelectionType === 'SPECIFIC_ATHLETES' && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {athletes.length === 0 ? (
                  <p className="text-sm text-on-surface-muted italic">No active athletes found in this sport.</p>
                ) : (
                  athletes.map(athlete => (
                    <label key={athlete.id} className="flex items-center gap-3 p-3 border border-border rounded hover:bg-surface-hover cursor-pointer bg-surface">
                      <input 
                        type="checkbox" 
                        checked={selectedAthleteIds.includes(athlete.id)}
                        onChange={() => toggleAthleteSelection(athlete.id)}
                        className="w-4 h-4 text-primary rounded mt-1 self-start"
                      />
                      <div className="w-10 h-10 rounded-full bg-surface-hover overflow-hidden flex-shrink-0 flex items-center justify-center">
                        {athlete.profilePhoto ? (
                          <img src={athlete.profilePhoto} alt={athlete.firstName} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-on-surface-muted font-bold text-lg">{athlete.firstName[0]}</span>
                        )}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold truncate">{athlete.firstName} {athlete.lastName}</span>
                        <span className="text-xs text-on-surface-muted truncate">{athlete.matricNumber}</span>
                        {(athlete.faculty || athlete.department) && (
                          <span className="text-[10px] text-on-surface-muted truncate mt-0.5">
                            {athlete.department} • {athlete.faculty}
                          </span>
                        )}
                      </div>
                    </label>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
