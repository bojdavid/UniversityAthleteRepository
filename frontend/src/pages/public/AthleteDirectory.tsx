import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../lib/components/common/Button';
import { Input } from '../../lib/components/common/Input';
import { Card, CardContent } from '../../lib/components/common/Card';
import { Badge } from '../../lib/components/common/Badge';
import { Shield, Search, Filter } from 'lucide-react';
import { apiClient } from '../../lib/api/client';
import { Spinner } from '../../lib/components/common/Spinner';
import { useAuthStore } from '../../lib/stores/authStore';

export const AthleteDirectory: React.FC = () => {
  const { token } = useAuthStore();
  const [athletes, setAthletes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchAthletes = async () => {
      try {
        const res = await apiClient.get('/athletes');
        setAthletes(res.data.data || []);
      } catch (err) {
        console.error('Failed to fetch athletes', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAthletes();
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-s4 lg:px-s5">
        <Link to="/" className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="text-h3 font-bold text-primary">AthleteRepo</h1>
        </Link>
        <nav className="flex items-center gap-4">
          {!token ? (
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
          ) : (
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">Dashboard</Button>
            </Link>
          )}
        </nav>
      </header>

      <main className="flex-1 max-w-max-width w-full mx-auto px-s4 py-s5 flex flex-col gap-s4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-display font-bold text-primary">Athlete Directory</h1>
            <p className="text-on-surface-muted mt-1">Browse verified student athletes and their achievements.</p>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-on-surface-muted" />
              <Input className="pl-9" placeholder="Search athletes..." />
            </div>
            <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
              Filters
            </Button>
          </div>
        </div>

        {/* Directory Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Spinner size="lg" />
          </div>
        ) : athletes.length === 0 ? (
          <div className="flex justify-center items-center py-12 text-on-surface-muted">
            No athletes found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-s4">
            {athletes.map((athlete) => (
              <Link key={athlete.id} to={`/athlete/${athlete.id}`}>
                <Card className="hover:border-primary transition-colors cursor-pointer group h-full">
                  <CardContent className="p-s4 flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-ui-blue-tint text-primary flex items-center justify-center font-bold text-h1 mb-4 group-hover:scale-105 transition-transform overflow-hidden">
                      {athlete.profilePhoto ? (
                        <img src={athlete.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        athlete.firstName?.charAt(0)
                      )}
                    </div>
                    <h3 className="text-h3 font-semibold text-primary">{athlete.firstName} {athlete.lastName}</h3>
                    
                    <p className="text-on-surface-muted text-sm mb-3">
                      {athlete.sports && athlete.sports.length > 0 
                        ? athlete.sports.map((s: any) => s.name).join(' • ') 
                        : 'No sports assigned'}
                    </p>
                    
                    {athlete.verificationStatus === 'approved' && (
                      <Badge variant="verified">Verified Profile</Badge>
                    )}
                    {athlete.verificationStatus === 'pending' && (
                      <Badge variant="pending">Pending Verification</Badge>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
