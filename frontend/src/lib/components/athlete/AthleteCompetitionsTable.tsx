import * as React from 'react';
import { Card, CardContent } from '../shared/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { ReviewStatusBadge } from '../shared/ReviewStatusBadge';
import type { Competition } from '../../types';

interface AthleteCompetitionsTableProps {
  competitions: Competition[];
  onOpenRecordModal?: () => void;
}

export const AthleteCompetitionsTable: React.FC<AthleteCompetitionsTableProps> = ({
  competitions,
}) => {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
      <CardContent className="p-0">
        {competitions.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/50">
                <TableHead className="font-bold text-xs text-slate-600">Competition Name</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Sport</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Result / Position</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Score / Time</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Date / Year</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Venue</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {competitions.map((comp) => (
                <TableRow key={comp.id} className="hover:bg-slate-50/70 transition-colors">
                  <TableCell className="font-bold text-xs text-[#002147] py-3.5">
                    {comp.name}
                    {comp.description && (
                      <span className="block text-[11px] font-normal text-slate-400 truncate max-w-xs mt-0.5">
                        {comp.description}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-slate-700">
                    {comp.sport?.name || 'Varsity Sport'}
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-slate-800">
                    {comp.resultPosition || 'Participant'}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 font-mono">
                    {comp.resultTimeScore || '—'}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600">
                    {comp.month ? `${comp.month}/${comp.year}` : comp.year}
                  </TableCell>
                  <TableCell className="text-xs text-slate-500">
                    {comp.location || '—'}
                  </TableCell>
                  <TableCell>
                    <ReviewStatusBadge status={comp.reviewStatus} size="sm" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="p-12 text-center text-slate-400 text-xs">
            No competition records found. Click "+ Record Competition" to log your participation history.
          </div>
        )}
      </CardContent>
    </Card>
  );
};
