import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { Button } from '../shared/Button';
import { MedalBadge } from '../shared/MedalBadge';
import { ReviewStatusBadge } from '../shared/ReviewStatusBadge';
import type { Competition, Achievement } from '../../types';

interface CoachSquadRecordsTableProps {
  competitions: Competition[];
  achievements: Achievement[];
  subTab: 'competitions' | 'achievements';
  onSubTabChange: (tab: 'competitions' | 'achievements') => void;
  onOpenDirectLog: (type: 'competition' | 'achievement') => void;
}

export const CoachSquadRecordsTable: React.FC<CoachSquadRecordsTableProps> = ({
  competitions,
  achievements,
  subTab,
  onSubTabChange,
  onOpenDirectLog,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onSubTabChange('competitions')}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
              subTab === 'competitions'
                ? 'bg-[#002147] text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Tournament Participations ({competitions.length})
          </button>
          <button
            onClick={() => onSubTabChange('achievements')}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
              subTab === 'achievements'
                ? 'bg-[#002147] text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Medals & Honors ({achievements.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpenDirectLog('competition')}
            className="text-xs font-bold"
          >
            + Record Participation
          </Button>
          <Button
            variant="accent"
            size="sm"
            onClick={() => onOpenDirectLog('achievement')}
            className="text-xs font-bold"
          >
            + Award Medal
          </Button>
        </div>
      </div>

      {subTab === 'competitions' ? (
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardContent className="p-0">
            {competitions.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/50">
                    <TableHead className="font-bold text-xs text-slate-600">Athlete</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Competition</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Position / Score</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Year</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {competitions.map((c) => (
                    <TableRow key={c.id} className="hover:bg-slate-50/70 transition-colors">
                      <TableCell className="py-3">
                        <span className="font-bold text-xs text-[#002147] block">
                          {`${c.athleteProfile?.firstName || ''} ${c.athleteProfile?.lastName || ''}`.trim() || 'Athlete'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          #{c.athleteProfile?.matricNumber || 'Matric'}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs font-semibold text-slate-800">
                        {c.name}
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {c.sport?.name || 'Sport'}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs">
                        <span className="font-bold text-[#002147]">{c.resultPosition || 'Participant'}</span>
                        {c.resultTimeScore && <span className="font-mono text-slate-500 ml-1.5">({c.resultTimeScore})</span>}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">{c.month ? `${c.month}/${c.year}` : c.year}</TableCell>
                      <TableCell>
                        <ReviewStatusBadge status={c.reviewStatus} size="sm" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-12 text-center text-slate-400 text-xs">
                No squad tournament participations logged yet. Click "+ Record Participation" to add one for your athletes.
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardContent className="p-0">
            {achievements.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/50">
                    <TableHead className="font-bold text-xs text-slate-600">Athlete</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Achievement Title</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Medal</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Tournament / Sport</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Year</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {achievements.map((ach) => (
                    <TableRow key={ach.id} className="hover:bg-slate-50/70 transition-colors">
                      <TableCell className="py-3">
                        <span className="font-bold text-xs text-[#002147] block">
                          {`${ach.athleteProfile?.firstName || ''} ${ach.athleteProfile?.lastName || ''}`.trim() || 'Athlete'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          #{ach.athleteProfile?.matricNumber || 'Matric'}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs font-semibold text-slate-800">{ach.title}</TableCell>
                      <TableCell>
                        <MedalBadge result={ach.medalResult} size="sm" />
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        <span className="font-semibold text-[#002147] block">
                          {ach.competitionCriteria?.name || ach.competition?.name || 'Tournament'}
                        </span>
                        <span className="text-[11px] text-slate-400">{ach.sport?.name || 'Varsity Sport'}</span>
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {ach.month ? `${ach.month}/${ach.year}` : ach.year}
                      </TableCell>
                      <TableCell>
                        <ReviewStatusBadge status={ach.reviewStatus} size="sm" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-12 text-center text-slate-400 text-xs">
                No squad achievements logged yet. Click "+ Award Medal" to award one to an athlete.
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
