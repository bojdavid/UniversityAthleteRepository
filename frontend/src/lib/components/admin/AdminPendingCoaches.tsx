import * as React from 'react';
import { toast } from 'sonner';
import { Card, CardHeader, CardTitle, CardContent } from '../shared/Card';
import { Button } from '../shared/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { apiClient } from '../../api/client';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Spinner } from '../shared/Spinner';

export const AdminPendingCoaches: React.FC = () => {
  const [coaches, setCoaches] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [approvingId, setApprovingId] = React.useState<string | null>(null);

  const fetchCoaches = async () => {
    try {
      const res = await apiClient.get('/coaches?limit=100');
      const allCoaches = res.data.data || [];
      const pendingCoaches = allCoaches.filter((c: any) => c.verificationStatus !== 'approved');
      setCoaches(pendingCoaches);
    } catch (err) {
      console.error('Failed to fetch coaches', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchCoaches();
  }, []);

  const handleApprove = async (id: string) => {
    try {
      setApprovingId(id);
      await apiClient.patch(`/coaches/${id}/approve`);
      setCoaches((prev) => prev.filter((c) => c.id !== id));
      toast.success('Coach credentials approved successfully.');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to approve coach');
    } finally {
      setApprovingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-6">
        <Spinner size="md" />
      </div>
    );
  }

  if (coaches.length === 0) {
    return null;
  }

  return (
    <Card className="rounded-2xl border-amber-200 shadow-xs bg-white overflow-hidden">
      <CardHeader className="bg-amber-50/70 border-b border-amber-100 p-5 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-extrabold text-[#002147] flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 text-amber-600" />
          Pending Coach Approvals ({coaches.length})
        </CardTitle>
        <span className="text-xs font-bold text-amber-700 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
          Action Required
        </span>
      </CardHeader>
      <CardContent className="p-0">
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Coach Personnel</TableHead>
                <TableHead>Staff Identification</TableHead>
                <TableHead>Sport Division</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coaches.map((coach) => (
                <TableRow key={coach.id} className="hover:bg-slate-50/80 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-xs overflow-hidden border border-slate-200 shadow-xs shrink-0">
                        {coach.profilePhoto ? (
                          <img src={coach.profilePhoto} alt={coach.firstName} className="w-full h-full object-cover" />
                        ) : (
                          coach.firstName?.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-[#002147]">{coach.firstName} {coach.lastName}</div>
                        <div className="text-xs text-slate-500 capitalize">{coach.gender || 'Official'}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs font-mono font-semibold text-slate-700">
                    {coach.staffId || 'Staff ID Pending'}
                  </TableCell>
                  <TableCell>
                    {coach.sport?.name ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E4F1FF] text-[#002147] border border-[#002147]/15">
                        {coach.sport.name}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 italic">No Sport Assigned</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="text-xs font-bold gap-1.5"
                      onClick={() => handleApprove(coach.id)}
                      disabled={approvingId === coach.id}
                    >
                      {approvingId === coach.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD700]" />
                          <span>Approve Credentials</span>
                        </>
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile View */}
        <div className="flex flex-col md:hidden p-4 divide-y divide-slate-100">
          {coaches.map((coach) => (
            <div key={coach.id} className="py-4 first:pt-0 last:pb-0 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-sm overflow-hidden">
                  {coach.profilePhoto ? (
                    <img src={coach.profilePhoto} alt={coach.firstName} className="w-full h-full object-cover" />
                  ) : (
                    coach.firstName?.charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <div className="font-bold text-sm text-[#002147]">{coach.firstName} {coach.lastName}</div>
                  <div className="text-xs text-slate-500 font-mono">Staff ID: {coach.staffId || 'N/A'}</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between gap-2 pt-2">
                <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {coach.sport?.name || 'Unassigned'}
                </span>
                
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="text-xs font-bold"
                  onClick={() => handleApprove(coach.id)}
                  disabled={approvingId === coach.id}
                >
                  {approvingId === coach.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Approve'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

