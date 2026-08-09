import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Table } from '../common/Table';
import { apiClient } from '../../lib/api/client';
import { Loader2, CheckCircle } from 'lucide-react';
import { Spinner } from '../common/Spinner';
import { cn } from '../../lib/utils/cn';

export const AdminPendingCoaches: React.FC = () => {
  const [coaches, setCoaches] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [approvingId, setApprovingId] = React.useState<string | null>(null);
  const [, setError] = React.useState('');

  const fetchCoaches = async () => {
    try {
      // The public endpoint returns all coaches. We will filter pending ones.
      // Ideally, there should be an admin endpoint or filter query, but we'll do client-side filter for now.
      const res = await apiClient.get('/coaches?limit=100');
      const allCoaches = res.data.data || [];
      const pendingCoaches = allCoaches.filter((c: any) => c.verificationStatus !== 'approved');
      setCoaches(pendingCoaches);
    } catch (err) {
      console.error('Failed to fetch coaches', err);
      setError('Failed to load pending coaches');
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
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to approve coach');
    } finally {
      setApprovingId(null);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Pending Coaches</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <Spinner size="md" />
        </CardContent>
      </Card>
    );
  }

  if (coaches.length === 0) {
    return null; // Don't show if there are no pending coaches
  }

  return (
    <Card className="border-warning/50">
      <CardHeader className="bg-warning/5 border-b border-warning/10 pb-4">
        <CardTitle className="text-warning-dark flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          Pending Coach Approvals
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="hidden md:block">
          <Table>
            <thead>
            <tr className="border-b border-border bg-surface-hover">
              <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Coach</th>
              <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Staff ID</th>
              <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Sport</th>
              <th className="text-right p-s3 text-sm font-semibold text-on-surface-muted">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coaches.map((coach) => (
              <tr key={coach.id} className="border-b border-border hover:bg-surface-hover/50 transition-colors">
                <td className="p-s3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-xs overflow-hidden">
                      {coach.profilePhoto ? (
                        <img src={coach.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        coach.firstName?.charAt(0)
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-primary">{coach.firstName} {coach.lastName}</div>
                      <div className="text-xs text-on-surface-muted capitalize">{coach.gender}</div>
                    </div>
                  </div>
                </td>
                <td className="p-s3 text-sm text-on-surface-muted">{coach.staffId}</td>
                <td className="p-s3">
                  {coach.sport?.name ? (
                    <Badge variant="default">{coach.sport.name}</Badge>
                  ) : (
                    <span className="text-sm text-on-surface-muted">None</span>
                  )}
                </td>
                <td className="p-s3 text-right">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    onClick={() => handleApprove(coach.id)}
                    disabled={approvingId === coach.id}
                  >
                    {approvingId === coach.id ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Approve'}
                  </Button>
                </td>
              </tr>
            ))}
            </tbody>
          </Table>
        </div>

        {/* Mobile View */}
        <div className="flex flex-col md:hidden">
          {coaches.map((coach, i) => (
            <div key={coach.id} className={cn("p-s4 flex flex-col gap-4", i !== coaches.length - 1 && "border-b border-border")}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-lg overflow-hidden">
                  {coach.profilePhoto ? (
                    <img src={coach.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    coach.firstName?.charAt(0)
                  )}
                </div>
                <div>
                  <div className="font-semibold text-primary text-lg">{coach.firstName} {coach.lastName}</div>
                  <div className="text-sm text-on-surface-muted capitalize">{coach.gender} • Staff ID: {coach.staffId}</div>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  {coach.sport?.name ? (
                    <Badge variant="default">{coach.sport.name}</Badge>
                  ) : (
                    <span className="text-sm text-on-surface-muted">No Sport Assigned</span>
                  )}
                </div>
                
                <Button 
                  variant="primary" 
                  size="sm" 
                  onClick={() => handleApprove(coach.id)}
                  disabled={approvingId === coach.id}
                >
                  {approvingId === coach.id ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Approve Coach'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
