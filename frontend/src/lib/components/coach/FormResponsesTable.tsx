import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Input } from '../common/Input';
import { Search } from 'lucide-react';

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
    <Card>
      <CardHeader className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <CardTitle>
          Responses ({responsesDataLength})
        </CardTitle>
        <div className="relative max-w-sm w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-muted" />
          <Input 
            placeholder="Search by athlete name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 p-3 bg-surface-hover text-on-surface-muted text-sm rounded-md border border-border/50">
          <span className="font-medium">Note:</span> Athlete details (Matric No., Faculty, Department, Phone) are automatically prepopulated from their profiles.
        </div>
        {responsesDataLength === 0 ? (
          <div className="text-center py-12 text-on-surface-muted bg-surface-hover rounded-lg border border-dashed border-border/50">
            No athletes have submitted responses for this form yet.
          </div>
        ) : filteredResponses.length === 0 ? (
          <div className="text-center py-8 text-on-surface-muted">
            No responses match your search.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-on-surface-muted uppercase bg-surface-hover">
                <tr>
                  <th className="px-4 py-3 min-w-[150px]">Athlete</th>
                  <th className="px-4 py-3 min-w-[120px]">Matric No.</th>
                  <th className="px-4 py-3 min-w-[150px]">Faculty</th>
                  <th className="px-4 py-3 min-w-[150px]">Department</th>
                  <th className="px-4 py-3 min-w-[130px]">Phone</th>
                  <th className="px-4 py-3 min-w-[120px]">Submitted At</th>
                  {formFields.map((field: any) => (
                    <th key={field.id} className="px-4 py-3 min-w-[150px] whitespace-nowrap">
                      {field.fieldLabel}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredResponses.map((row) => (
                  <tr key={row.athlete.id} className="border-b border-border bg-surface hover:bg-surface-hover/50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-primary">
                        {row.athlete.firstName} {row.athlete.lastName}
                      </div>
                      <div className="text-xs text-on-surface-muted">
                        {row.athlete.user?.email}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-on-surface-muted">
                      {row.athlete.matricNumber || '-'}
                    </td>
                    <td className="px-4 py-3 text-on-surface-muted">
                      {row.athlete.faculty?.name || '-'}
                    </td>
                    <td className="px-4 py-3 text-on-surface-muted">
                      {row.athlete.department?.name || '-'}
                    </td>
                    <td className="px-4 py-3 text-on-surface-muted">
                      {row.athlete.phoneNumber || '-'}
                    </td>
                    <td className="px-4 py-3 text-on-surface-muted whitespace-nowrap">
                      {new Date(row.submittedAt).toLocaleDateString()}
                    </td>
                    {formFields.map((field: any) => (
                      <td key={field.id} className="px-4 py-3 max-w-[200px] truncate" title={String(row.answers[field.id] || '')}>
                        {row.answers[field.id] || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
