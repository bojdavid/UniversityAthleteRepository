import * as React from 'react';
import { Badge } from '../shared/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { Button } from '../shared/Button';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { apiClient } from "../../api/client";
import { Loader2, CheckCircle2, Shield } from 'lucide-react';
import { Card, CardContent } from '../shared/Card';


interface AthleteRosterTableProps {
  athletes: any[];
  setAthletes?: React.Dispatch<React.SetStateAction<any[]>>;
}

export const AthleteRosterTable: React.FC<AthleteRosterTableProps> = ({ athletes, setAthletes }) => {
  const [approvingId, setApprovingId] = React.useState<string | null>(null);

  const handleApprove = async (id: string) => {
    if (!setAthletes) return;
    setApprovingId(id);
    try {
      await apiClient.patch(`/athletes/${id}/approve`, { notes: 'Approved from coach roster' });
      setAthletes((prev) => prev.map(a => a.id === id ? { ...a, verificationStatus: 'approved' } : a));
      toast.success('Athlete approved successfully.');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to approve athlete');
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <>
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student Athlete</TableHead>
              <TableHead>Matriculation No</TableHead>
              <TableHead>Verification Status</TableHead>
              <TableHead>Sport Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {athletes.map((athlete) => {
              const isApproved = athlete.verificationStatus === 'approved' || athlete.verificationStatus === 'verified';
              const fullName = `${athlete.firstName || ''} ${athlete.lastName || ''}`.trim() || 'Student Athlete';

              return (
                <TableRow key={athlete.id} className="hover:bg-slate-50/80 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-xs overflow-hidden border border-slate-200 shadow-xs shrink-0">
                        {athlete.profilePhoto ? (
                          <img src={athlete.profilePhoto} alt={fullName} className="w-full h-full object-cover" />
                        ) : (
                          fullName.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-sm text-[#002147] truncate">{fullName}</span>
                          {athlete.captainHistories?.some((h: any) => h.isCurrent) && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-[#002147] text-[#FFD700] border border-[#FFD700]/30 shrink-0">
                              <Shield className="w-2.5 h-2.5" /> Captain
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-500 truncate block">{athlete.department?.name || athlete.department || 'General'}</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="text-xs font-mono font-semibold text-slate-600">
                    #{athlete.matricNumber || 'Pending'}
                  </TableCell>
                  <TableCell>
                    {isApproved ? (
                      <Badge variant="verified" className="text-[11px] font-bold">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge variant="pending" className="text-[11px] font-bold">
                        Pending
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={athlete.sportStatus === 'graduated' ? 'graduated' : 'active'} className="text-[11px]">
                      {athlete.sportStatus === 'graduated' ? 'Graduated' : 'Active Squad'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      {!isApproved && setAthletes && (
                        <Button
                          variant="accent"
                          size="sm"
                          className="text-xs font-bold"
                          onClick={() => handleApprove(athlete.id)}
                          disabled={approvingId === athlete.id}
                        >
                          {approvingId === athlete.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Approve'}
                        </Button>
                      )}
                      <Link to={`/dashboard/roster/athlete/${athlete.id}`}>
                        <Button variant="outline" size="sm" className="text-xs font-bold">
                          View Roster Record
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="flex flex-col gap-4 md:hidden p-4">
        {athletes.map((athlete) => {
          const isApproved = athlete.verificationStatus === 'approved' || athlete.verificationStatus === 'verified';
          const fullName = `${athlete.firstName || ''} ${athlete.lastName || ''}`.trim() || 'Athlete';

          return (
            <Card key={athlete.id} className="bg-white border border-slate-200 shadow-xs rounded-xl overflow-hidden">
              <CardContent className="p-4 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-sm overflow-hidden border border-slate-200">
                    {athlete.profilePhoto ? (
                      <img src={athlete.profilePhoto} alt={fullName} className="w-full h-full object-cover" />
                    ) : (
                      fullName.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-bold text-sm text-[#002147] truncate">{fullName}</span>
                    <span className="text-xs text-slate-500 font-mono">#{athlete.matricNumber || 'Pending'}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant={isApproved ? 'verified' : 'pending'} className="text-[10px] font-bold">
                    {isApproved ? 'Verified' : 'Pending Verification'}
                  </Badge>
                  {athlete.sportStatus === 'graduated' && (
                    <Badge variant="graduated" className="text-[10px]">Graduated</Badge>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 mt-2 pt-3 border-t border-slate-100">
                  {!isApproved && setAthletes && (
                    <Button
                      variant="accent"
                      size="sm"
                      className="text-xs font-bold"
                      onClick={() => handleApprove(athlete.id)}
                      disabled={approvingId === athlete.id}
                    >
                      {approvingId === athlete.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Approve'}
                    </Button>
                  )}
                  <Link to={`/dashboard/roster/athlete/${athlete.id}`} className="flex-1 text-center">
                    <Button variant="outline" size="sm" className="w-full text-xs font-bold">
                      View Profile
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
};

