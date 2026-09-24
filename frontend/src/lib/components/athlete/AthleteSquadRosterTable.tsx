import * as React from 'react';
import { Link } from 'react-router-dom';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { Button } from '../shared/Button';
import { Badge } from '../shared/Badge';
import { ShieldCheck, Shield } from 'lucide-react';

interface AthleteSquadRosterTableProps {
  members: any[];
  myProfileId?: string;
}

export const AthleteSquadRosterTable: React.FC<AthleteSquadRosterTableProps> = ({
  members,
  myProfileId,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student Athlete</TableHead>
            <TableHead className="hidden md:table-cell">Academic Faculty</TableHead>
            <TableHead className="hidden lg:table-cell">Department</TableHead>
            <TableHead className="w-[120px] text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((athlete) => {
            const isMe = athlete.id === myProfileId;
            const isVerified = athlete.verificationStatus === 'approved' || athlete.verificationStatus === 'verified';
            const isCaptain = athlete.captainHistories?.some((h: any) => h.isCurrent);
            const fullName = `${athlete.firstName || ''} ${athlete.lastName || ''}`.trim() || 'Athlete';

            return (
              <TableRow key={athlete.id} className={isMe ? 'bg-blue-50/40 hover:bg-blue-50/60' : ''}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-xs overflow-hidden border border-slate-200 shadow-xs relative">
                      {athlete.profilePhoto ? (
                        <img src={athlete.profilePhoto} alt={fullName} className="w-full h-full object-cover" />
                      ) : (
                        fullName.charAt(0).toUpperCase()
                      )}
                      {isCaptain && (
                        <div className="absolute -bottom-1 -right-1 bg-[#FFD700] text-[#002147] rounded-full p-0.5 border-2 border-white">
                          <Shield className="w-3 h-3 fill-current" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-[#002147] truncate">{fullName}</span>
                        {isMe && <Badge variant="navy" className="text-[10px] px-2 py-0">You</Badge>}
                        {isCaptain && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#002147] text-[#FFD700]">
                            <Shield className="w-2.5 h-2.5 fill-[#FFD700]" /> Captain
                          </span>
                        )}
                        {isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </div>
                      <span className="text-xs text-slate-500 font-mono mt-0.5">
                        #{athlete.matricNumber || 'Matric Pending'}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-xs font-semibold text-slate-700">
                  {athlete.faculty?.name || athlete.faculty || '-'}
                </TableCell>
                <TableCell className="hidden lg:table-cell text-xs text-slate-600">
                  {athlete.department?.name || athlete.department || '-'}
                </TableCell>
                <TableCell className="text-right">
                  <Link to={`/athlete/${athlete.id}`}>
                    <Button variant={isMe ? 'secondary' : 'outline'} size="sm" className="text-xs font-bold">
                      Profile
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
