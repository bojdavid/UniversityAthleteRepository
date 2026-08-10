import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../../lib/components/common/Button';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { apiClient } from '../../../lib/api/client';
import { Spinner } from '../../../lib/components/common/Spinner';
import { AthleteProfileSummary } from '../../../lib/components/athlete/AthleteProfileSummary';
import { Card, CardContent } from '../../../lib/components/common/Card';
import { Badge } from '../../../lib/components/common/Badge';

export const CoachAthleteProfile: React.FC = () => {
  const { id } = useParams();
  const [profile, setProfile] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [approving, setApproving] = React.useState(false);

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiClient.get(`/athletes/${id}`);
        setProfile(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProfile();
  }, [id]);

  const handleApprove = async () => {
    if (!profile) return;
    setApproving(true);
    try {
      await apiClient.patch(`/athletes/${profile.id}/approve`, { notes: 'Approved from coach dashboard' });
      const res = await apiClient.get(`/athletes/${id}`);
      setProfile(res.data);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to approve athlete');
    } finally {
      setApproving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 h-64">
        <p className="text-error">{error || 'Athlete not found'}</p>
        <Link to="/dashboard/roster">
          <Button>Back to Roster</Button>
        </Link>
      </div>
    );
  }

  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <div className="flex flex-col gap-s4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-on-surface-muted">
          <Link to="/dashboard/roster" className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            Back to Roster
          </Link>
        </div>
        <div className="flex items-center gap-3">
          {profile.verificationStatus !== 'approved' && (
            <Button onClick={handleApprove} disabled={approving}>
              {approving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Approve Athlete
            </Button>
          )}
        </div>
      </div>

      <Card className="bg-surface border border-border shadow-sm">
        <CardContent className="p-s4 flex flex-col md:flex-row gap-6">
          <div className="w-24 h-24 shrink-0 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-h2 overflow-hidden shadow-sm">
            {profile.profilePhoto ? (
              <img src={profile.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              profile.firstName?.charAt(0)
            )}
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <h2 className="text-h2 font-bold text-primary">{fullName}</h2>
              <Badge variant={profile.verificationStatus === 'approved' ? 'verified' : 'pending'}>
                {profile.verificationStatus === 'approved' ? 'Verified' : 'Pending'}
              </Badge>
            </div>
            <div className="text-sm text-on-surface-muted mt-2 space-y-1">
              <div><span className="font-medium text-on-surface">Matric Number:</span> {profile.matricNumber || 'N/A'}</div>
              <div><span className="font-medium text-on-surface">Gender:</span> {profile.gender}</div>
              <div><span className="font-medium text-on-surface">Phone:</span> {profile.phoneNumber || 'N/A'}</div>
            </div>
            {profile.biography && (
              <p className="mt-3 text-sm text-on-surface">{profile.biography}</p>
            )}
          </div>
        </CardContent>
      </Card>

      <AthleteProfileSummary profile={profile} />
    </div>
  );
};
