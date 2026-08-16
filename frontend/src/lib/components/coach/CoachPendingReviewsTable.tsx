import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { Button } from '../shared/Button';
import { MedalBadge } from '../shared/MedalBadge';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { Achievement, Competition } from '../../types';

interface CoachPendingReviewsTableProps {
  pendingAchievements: Achievement[];
  pendingCompetitions: Competition[];
  subTab: 'achievements' | 'competitions';
  onSubTabChange: (tab: 'achievements' | 'competitions') => void;
  onOpenReview: (item: any, type: 'achievement' | 'competition') => void;
}

export const CoachPendingReviewsTable: React.FC<CoachPendingReviewsTableProps> = ({
  pendingAchievements,
  pendingCompetitions,
  subTab,
  onSubTabChange,
  onOpenReview,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
        <button
          onClick={() => onSubTabChange('achievements')}
          className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
            subTab === 'achievements'
              ? 'bg-[#002147] text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          Achievement Submissions ({pendingAchievements.length})
        </button>
        <button
          onClick={() => onSubTabChange('competitions')}
          className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
            subTab === 'competitions'
              ? 'bg-[#002147] text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          Participation Records ({pendingCompetitions.length})
        </button>
      </div>

      {subTab === 'achievements' ? (
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardContent className="p-0">
            {pendingAchievements.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/50">
                    <TableHead className="font-bold text-xs text-slate-600">Athlete</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Achievement Title</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Medal</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Tournament / Sport</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Date / Year</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600 text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingAchievements.map((ach) => (
                    <TableRow key={ach.id} className="hover:bg-slate-50/70 transition-colors">
                      <TableCell className="py-3.5">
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
                      <TableCell className="text-right">
                        <Button
                          variant="accent"
                          size="sm"
                          onClick={() => onOpenReview(ach, 'achievement')}
                          className="text-xs font-bold shadow-xs"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-12 text-center text-slate-400 text-xs">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
                All achievement submissions have been reviewed!
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
          <CardContent className="p-0">
            {pendingCompetitions.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/50">
                    <TableHead className="font-bold text-xs text-slate-600">Athlete</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Competition</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Result / Score</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600">Date / Year</TableHead>
                    <TableHead className="font-bold text-xs text-slate-600 text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingCompetitions.map((comp) => (
                    <TableRow key={comp.id} className="hover:bg-slate-50/70 transition-colors">
                      <TableCell className="py-3.5">
                        <span className="font-bold text-xs text-[#002147] block">
                          {`${comp.athleteProfile?.firstName || ''} ${comp.athleteProfile?.lastName || ''}`.trim() || 'Athlete'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          #{comp.athleteProfile?.matricNumber || 'Matric'}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs font-semibold text-slate-800">
                        {comp.name}
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {comp.sport?.name || 'Sport'}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs">
                        <span className="font-bold text-[#002147]">{comp.resultPosition || 'Participant'}</span>
                        {comp.resultTimeScore && <span className="font-mono text-slate-500 ml-1">({comp.resultTimeScore})</span>}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {comp.month ? `${comp.month}/${comp.year}` : comp.year}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="accent"
                          size="sm"
                          onClick={() => onOpenReview(comp, 'competition')}
                          className="text-xs font-bold shadow-xs"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-12 text-center text-slate-400 text-xs">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
                All competition participation entries have been reviewed!
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
