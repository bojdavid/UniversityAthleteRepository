import * as React from 'react';
import { Badge } from '../common/Badge';
import { Table } from '../common/Table';
import { Button } from '../common/Button';
import { Link } from 'react-router-dom';
import { apiClient } from '../../lib/api/client';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from '../common/Card';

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
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to approve athlete');
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <>
      <div className="hidden md:block">
        <Table>
          <thead>
        <tr className="border-b border-border bg-surface-hover">
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Athlete Name</th>
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Matric Number</th>
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Status</th>
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Clearance</th>
          <th className="text-right p-s3 text-sm font-semibold text-on-surface-muted">Actions</th>
        </tr>
      </thead>
      <tbody>
        {athletes.map((athlete) => (
          <tr key={athlete.id} className="border-b border-border hover:bg-surface-hover/50 transition-colors">
            <td className="p-s3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-xs overflow-hidden">
                  {athlete.profilePhoto ? (
                    <img src={athlete.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    athlete.firstName?.charAt(0)
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-primary">{athlete.firstName} {athlete.lastName}</span>
                  {athlete.sportStatus === 'graduated' && (
                    <Badge variant="default">Graduated</Badge>
                  )}
                </div>
              </div>
            </td>
            <td className="p-s3 text-sm text-on-surface-muted">{athlete.matricNumber || 'Does not exist'}</td>
            <td className="p-s3">
              <Badge variant={athlete.verificationStatus === 'approved' ? 'verified' : 'pending'}>
                {athlete.verificationStatus === 'approved' ? 'Verified' : 'Pending'}
              </Badge>
            </td>
            <td className="p-s3">
              <Badge variant="pending">
                Pending Forms
              </Badge>
            </td>
            <td className="p-s3 text-right">
              <div className="flex items-center justify-end gap-2">
                {athlete.verificationStatus !== 'approved' && setAthletes && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleApprove(athlete.id)}
                    disabled={approvingId === athlete.id}
                  >
                    {approvingId === athlete.id ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Approve'}
                  </Button>
                )}
                <Link to={`/dashboard/roster/athlete/${athlete.id}`}>
                  <Button variant="ghost" size="sm">View Profile</Button>
                </Link>
              </div>
            </td>
          </tr>
        ))}
        </tbody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="flex flex-col gap-4 md:hidden">
        {athletes.map((athlete) => (
          <Card key={athlete.id} className="bg-surface border border-border shadow-sm">
            <CardContent className="p-s4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 shrink-0 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-lg overflow-hidden">
                  {athlete.profilePhoto ? (
                    <img src={athlete.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    athlete.firstName?.charAt(0)
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-primary">{athlete.firstName} {athlete.lastName}</span>
                  <span className="text-sm text-on-surface-muted">{athlete.matricNumber || 'No Matric Number'}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Badge variant={athlete.verificationStatus === 'approved' ? 'verified' : 'pending'}>
                  {athlete.verificationStatus === 'approved' ? 'Verified' : 'Pending'}
                </Badge>
                <Badge variant="pending">Pending Forms</Badge>
                {athlete.sportStatus === 'graduated' && (
                  <Badge variant="default">Graduated</Badge>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 mt-2 pt-4 border-t border-border">
                {athlete.verificationStatus !== 'approved' && setAthletes && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleApprove(athlete.id)}
                    disabled={approvingId === athlete.id}
                  >
                    {approvingId === athlete.id ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Approve'}
                  </Button>
                )}
                <Link to={`/dashboard/roster/athlete/${athlete.id}`} className="flex-1 text-center">
                  <Button variant="outline" size="sm" className="w-full">View Profile</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};
