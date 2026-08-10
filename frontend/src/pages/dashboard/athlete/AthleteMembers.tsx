import * as React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAthleteDashboard } from '../../../lib/hooks/useAthleteDashboard';
import { athletesApi } from '../../../lib/api/athletes';
import { Spinner } from '../../../lib/components/common/Spinner';
import { Card, CardContent } from '../../../lib/components/common/Card';
import { Button } from '../../../lib/components/common/Button';
import { Badge } from '../../../lib/components/common/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../lib/components/common/Table';

export const AthleteMembers: React.FC = () => {
  const { profile, loading: profileLoading } = useAthleteDashboard();
  const [selectedSportId, setSelectedSportId] = useState<string | null>(null);
  const [members, setMembers] = useState<any[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);

  useEffect(() => {
    if (profile?.sports && profile.sports.length > 0 && !selectedSportId) {
      setSelectedSportId(profile.sports[0].id);
    }
  }, [profile, selectedSportId]);

  useEffect(() => {
    const fetchMembers = async () => {
      if (!selectedSportId) return;
      setLoadingMembers(true);
      try {
        const athletes = await athletesApi.getSportAthletes(selectedSportId);
        setMembers(athletes);
      } catch (err) {
        console.error('Failed to fetch sport members', err);
      } finally {
        setLoadingMembers(false);
      }
    };

    fetchMembers();
  }, [selectedSportId]);

  if (profileLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!profile?.sports || profile.sports.length === 0) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-display font-bold text-primary">My Team Members</h1>
        <Card>
          <CardContent className="py-12 text-center text-on-surface-muted">
            You are not currently enrolled in any sports. Join a sport to view your team members.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-display font-bold text-primary">My Team Members</h1>
        <p className="text-on-surface-muted mt-1">
          View other athletes who participate in your sports.
        </p>
      </div>

      {profile.sports.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 border-b border-border">
          {profile.sports.map((sportItem: any) => (
            <button
              key={sportItem.id}
              onClick={() => setSelectedSportId(sportItem.id)}
              className={`px-4 py-2 font-medium text-sm transition-colors whitespace-nowrap rounded-t-md ${
                selectedSportId === sportItem.id
                  ? 'border-b-2 border-primary text-primary bg-primary/5'
                  : 'text-on-surface-muted hover:text-on-surface hover:bg-surface-hover'
              }`}
            >
              {sportItem.name}
            </button>
          ))}
        </div>
      )}

      {loadingMembers ? (
        <div className="flex justify-center items-center h-48">
          <Spinner />
        </div>
      ) : members.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-on-surface-muted">
            No active members found for this sport.
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Athlete</TableHead>
                <TableHead className="hidden md:table-cell">Faculty</TableHead>
                <TableHead className="hidden lg:table-cell">Department</TableHead>
                <TableHead className="w-[120px] text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((athlete) => {
                const isMe = athlete.id === profile.id;
                
                return (
                  <TableRow key={athlete.id} className={isMe ? 'bg-primary/5 hover:bg-primary/10' : ''}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-sm overflow-hidden border border-border">
                          {athlete.profilePhoto ? (
                            <img src={athlete.profilePhoto} alt={`${athlete.firstName} ${athlete.lastName}`} className="w-full h-full object-cover" />
                          ) : (
                            athlete.firstName?.charAt(0)
                          )}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-primary truncate">
                              {athlete.firstName} {athlete.lastName}
                            </span>
                            {isMe && <Badge variant="default" className="text-[10px] px-1.5 py-0 whitespace-nowrap">You</Badge>}
                          </div>
                          <span className="text-xs text-on-surface-muted truncate mt-0.5">
                            {athlete.matricNumber || 'No Matric Number'}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm font-medium">
                      {athlete.faculty?.name || '-'}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm font-medium">
                      {athlete.department?.name || '-'}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link to={`/athlete/${athlete.id}`}>
                        <Button variant={isMe ? 'secondary' : 'outline'} size="sm" className="w-full">
                          View
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
};
