import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { Search, Edit2, Trash2 } from 'lucide-react';
import type { CompetitionCriteria, CompetitionType, Sport } from '../../types';

interface CoachCriteriaTableProps {
  criteria: CompetitionCriteria[];
  types: CompetitionType[];
  sports: Sport[];
  isAdmin: boolean;
  coachSport: Sport | null;
  search: string;
  onSearchChange: (val: string) => void;
  filterSport: string;
  onFilterSportChange: (val: string) => void;
  filterType: string;
  onFilterTypeChange: (val: string) => void;
  onEdit: (crit: CompetitionCriteria) => void;
  onDelete: (id: string) => void;
}

export const CoachCriteriaTable: React.FC<CoachCriteriaTableProps> = ({
  criteria,
  types,
  sports,
  isAdmin,
  coachSport,
  search,
  onSearchChange,
  filterSport,
  onFilterSportChange,
  filterType,
  onFilterTypeChange,
  onEdit,
  onDelete,
}) => {
  return (
    <Card className="rounded-2xl border-slate-200 shadow-xs overflow-hidden bg-white">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <CardTitle className="text-base font-extrabold text-[#002147]">Competition Reference Options</CardTitle>
          <p className="text-xs text-slate-500 mt-0.5">
            Tournament options configured here will appear in the dropdown when athletes record achievements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[180px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tournaments..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#002147]"
            />
          </div>

          {isAdmin ? (
            <select
              value={filterSport}
              onChange={(e) => onFilterSportChange(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white font-medium text-slate-700"
            >
              <option value="">All Sports</option>
              {sports.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          ) : (
            <span className="text-xs font-bold text-[#002147] bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              Sport: {coachSport?.name || 'Assigned Sport'}
            </span>
          )}

          <select
            value={filterType}
            onChange={(e) => onFilterTypeChange(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white font-medium text-slate-700"
          >
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t.id} value={t.id}>
                {t.code}
              </option>
            ))}
          </select>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {criteria.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/50">
                <TableHead className="font-bold text-xs text-slate-600">Competition Name</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Type</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Sport</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Year / Month</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Venue</TableHead>
                <TableHead className="font-bold text-xs text-slate-600">Status</TableHead>
                <TableHead className="font-bold text-xs text-slate-600 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {criteria.map((item) => (
                <TableRow key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <TableCell className="font-bold text-xs text-[#002147] py-3.5">
                    {item.name}
                    {item.description && (
                      <span className="block text-[11px] font-normal text-slate-400 truncate max-w-xs mt-0.5">
                        {item.description}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#002147] text-white uppercase tracking-wider">
                      {item.competitionType?.code || 'TYPE'}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-slate-700">
                    {item.sport?.name || 'All Sports'}
                  </TableCell>
                  <TableCell className="text-xs text-slate-600">
                    {item.month ? `${item.month}/${item.year}` : item.year}
                  </TableCell>
                  <TableCell className="text-xs text-slate-500">
                    {item.location || 'Campus / TBD'}
                  </TableCell>
                  <TableCell>
                    {item.isActive ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        Inactive
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onEdit(item)}
                        className="p-1.5 text-slate-500 hover:text-[#002147] hover:bg-slate-100 rounded-md transition-colors"
                        title="Edit Criteria"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                        title="Delete Criteria"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="p-12 text-center text-slate-400 text-xs">
            No tournament criteria options found matching filters. Click "Add Tournament Option" to register new reference criteria.
          </div>
        )}
      </CardContent>
    </Card>
  );
};
