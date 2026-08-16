import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { MedalBadge } from '../shared/MedalBadge';
import { ReviewStatusBadge } from '../shared/ReviewStatusBadge';
import type { Achievement } from '../../types';

interface AthleteAchievementsTableProps {
  achievements: Achievement[];
  onOpenSubmitModal?: () => void;
}

export const AthleteAchievementsTable: React.FC<AthleteAchievementsTableProps> = ({
  achievements,
}) => {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
      <CardContent className="p-0">
        {achievements.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/50">
                <TableHead className="font-bold text-xs text-slate-600">Achievement Title</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Sport</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Medal Result</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Tournament Context</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Date</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Verification Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {achievements.map((ach) => (
                <TableRow key={ach.id} className="hover:bg-slate-50/70 transition-colors">
                  <TableCell className="font-bold text-xs text-[#002147] py-3.5">
                    {ach.title}
                    {ach.description && (
                      <span className="block text-[11px] font-normal text-slate-400 truncate max-w-xs mt-0.5">
                        {ach.description}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-slate-700">
                    {ach.sport?.name || 'Varsity Sport'}
                  </TableCell>
                  <TableCell>
                    <MedalBadge result={ach.medalResult} size="sm" />
                  </TableCell>
                  <TableCell className="text-xs text-slate-600">
                    {ach.competitionCriteria?.name || ach.competition?.name || ach.issuer || 'Varsity Event'}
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
            No achievement records logged yet. Click "+ Submit Achievement" to add your medals and honors.
          </div>
        )}
      </CardContent>
    </Card>
  );
};
