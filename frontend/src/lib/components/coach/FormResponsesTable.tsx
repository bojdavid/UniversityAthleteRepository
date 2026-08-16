import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Input } from '../shared/Input';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { Search, FileSpreadsheet, Users, Info } from 'lucide-react';

interface FormResponsesTableProps {
  formFields: any[];
  responsesDataLength: number;
  filteredResponses: any[];
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

export const FormResponsesTable: React.FC<FormResponsesTableProps> = ({
  formFields,
  responsesDataLength,
  filteredResponses,
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <Card className="rounded-3xl border border-slate-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-slate-50/70 border-b border-slate-100 p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#002147] text-white flex items-center justify-center font-bold text-sm">
            <Users className="w-5 h-5 text-[#FFD700]" />
          </div>
          <div>
            <CardTitle className="text-base font-extrabold text-[#002147]">
              Athlete Submissions ({responsesDataLength})
            </CardTitle>
            <p className="text-xs text-slate-500">Real-time answers and athlete academic clearances</p>
          </div>
        </div>

        <div className="relative max-w-sm w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input 
            placeholder="Search by athlete name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-10 text-xs rounded-xl"
          />
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <div className="mb-5 p-3.5 bg-[#E4F1FF]/60 text-slate-700 text-xs font-medium rounded-2xl border border-[#002147]/10 flex items-center gap-2.5">
          <Info className="w-4 h-4 text-[#002147] shrink-0" />
          <span>Matriculation numbers, faculties, and academic departments are automatically verified against platform records.</span>
        </div>

        {responsesDataLength === 0 ? (
          <div className="text-center py-16 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <FileSpreadsheet className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-[#002147]">No Athlete Submissions Yet</p>
            <p className="text-xs text-slate-500 mt-1">Submitted responses will appear here as athletes complete the questionnaire.</p>
          </div>
        ) : filteredResponses.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            No responses match your current search query "{searchTerm}".
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
            <Table>
              <TableHeader className="bg-[#002147]">
                <TableRow className="border-none hover:bg-transparent">
                  <TableHead className="text-[#FFD700] uppercase text-[11px] font-bold tracking-wider py-3.5 px-4 min-w-[180px]">Athlete</TableHead>
                  <TableHead className="text-slate-200 uppercase text-[11px] font-bold tracking-wider py-3.5 px-4 min-w-[120px]">Matric No.</TableHead>
                  <TableHead className="text-slate-200 uppercase text-[11px] font-bold tracking-wider py-3.5 px-4 min-w-[150px]">Faculty</TableHead>
                  <TableHead className="text-slate-200 uppercase text-[11px] font-bold tracking-wider py-3.5 px-4 min-w-[150px]">Department</TableHead>
                  <TableHead className="text-slate-200 uppercase text-[11px] font-bold tracking-wider py-3.5 px-4 min-w-[120px]">Phone</TableHead>
                  <TableHead className="text-slate-200 uppercase text-[11px] font-bold tracking-wider py-3.5 px-4 min-w-[120px]">Submitted</TableHead>
                  {formFields.map((field: any) => (
                    <TableHead key={field.id} className="text-[#FFD700] uppercase text-[11px] font-bold tracking-wider py-3.5 px-4 min-w-[160px] whitespace-nowrap">
                      {field.fieldLabel}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResponses.map((row) => {
                  const facultyName = row.athlete.faculty?.name || row.athlete.faculty || '-';
                  const departmentName = row.athlete.department?.name || row.athlete.department || '-';
                  return (
                    <TableRow key={row.athlete.id} className="hover:bg-slate-50/80 transition-colors border-b border-slate-100">
                      <TableCell className="px-4 py-3.5">
                        <div className="font-extrabold text-xs text-[#002147]">
                          {row.athlete.firstName} {row.athlete.lastName}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                          {row.athlete.user?.email}
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-xs font-mono font-bold text-slate-700">
                        {row.athlete.matricNumber || row.athlete.matricNo || '-'}
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-xs text-slate-600 truncate max-w-[140px]">
                        {facultyName}
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-xs text-slate-600 truncate max-w-[140px]">
                        {departmentName}
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-xs text-slate-600 font-mono">
                        {row.athlete.phoneNumber || '-'}
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                        {new Date(row.submittedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </TableCell>
                      {formFields.map((field: any) => (
                        <TableCell key={field.id} className="px-4 py-3.5 text-xs text-slate-800 max-w-[200px] truncate" title={String(row.answers[field.id] || '')}>
                          {String(row.answers[field.id] || '-')}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

