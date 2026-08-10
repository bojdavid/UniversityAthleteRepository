import * as React from 'react';
import { Card, CardContent } from '../../../lib/components/common/Card';

import { Search, Filter } from 'lucide-react';
import { Input } from '../../../lib/components/common/Input';
import { apiClient } from '../../../lib/api/client';
import { Spinner } from '../../../lib/components/common/Spinner';
import { useAuthStore } from '../../../lib/stores/authStore';
import { AthleteRosterTable } from '../../../lib/components/coach/AthleteRosterTable';

export const CoachRoster: React.FC = () => {
  const { user } = useAuthStore();
  const [athletes, setAthletes] = React.useState<any[]>([]);
  const [profile, setProfile] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('all');

  React.useEffect(() => {
    const fetchData = async () => {
      if (!user?.coachProfileId) {
        setLoading(false);
        return;
      }
      try {
        const coachRes = await apiClient.get(`/coaches/${user.coachProfileId}`);
        setProfile(coachRes.data);
        const sportId = coachRes.data.sport?.id;
        if (sportId) {
          const res = await apiClient.get(`/athletes/sport/${sportId}`);
          setAthletes(res.data || []);
        } else {
          setAthletes([]);
        }
      } catch (err) {
        console.error('Failed to fetch roster athletes', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const filteredAthletes = React.useMemo(() => {
    return athletes.filter((athlete) => {
      const matchesSearch =
        athlete.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        athlete.lastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        athlete.matricNumber?.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesFilter = true;
      if (filterStatus === 'pending') {
        matchesFilter = athlete.verificationStatus !== 'approved';
      } else if (filterStatus === 'verified') {
        matchesFilter = athlete.verificationStatus === 'approved';
      } else if (filterStatus === 'graduated') {
        matchesFilter = athlete.sportStatus === 'graduated';
      } else if (filterStatus === 'active') {
        matchesFilter = athlete.sportStatus === 'active';
      }

      return matchesSearch && matchesFilter;
    });
  }, [athletes, searchQuery, filterStatus]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  if (profile && profile.verificationStatus !== 'approved') {
    return (
      <div className="flex justify-center items-center h-64 text-center">
        <Card className="max-w-md">
          <CardContent className="p-8">
            <h2 className="text-xl font-bold mb-2">Access Denied</h2>
            <p className="text-on-surface-muted">Your coach profile must be approved by an administrator before you can view your roster.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-s4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-display font-bold text-primary">My Roster</h1>
          <p className="text-on-surface-muted mt-1">Manage athletes assigned to your team.</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-on-surface-muted" />
            <Input 
              className="pl-9" 
              placeholder="Search roster..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="relative flex items-center">
            <Filter className="absolute left-3 h-4 w-4 text-on-surface-muted pointer-events-none" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-9 pr-8 py-2 text-sm rounded-md border border-border bg-surface text-on-surface focus:outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
            >
              <option value="all">All Athletes</option>
              <option value="pending">Pending Approval</option>
              <option value="verified">Verified</option>
              <option value="active">Active Sport Status</option>
              <option value="graduated">Graduated</option>
            </select>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Spinner size="lg" />
            </div>
          ) : filteredAthletes.length === 0 ? (
             <div className="p-8 text-center text-on-surface-muted">
                No athletes match your criteria.
             </div>
          ) : (
            <AthleteRosterTable athletes={filteredAthletes} setAthletes={setAthletes} />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

