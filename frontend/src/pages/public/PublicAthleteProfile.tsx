import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../lib/components/shared/Button';
import { Shield, ArrowLeft } from 'lucide-react';
import { apiClient } from '../../lib/api/client';
import { Spinner } from '../../lib/components/shared/Spinner';
import { useAuthStore } from '../../lib/stores/authStore';
import { PublicAthleteHero } from '../../lib/components/public/PublicAthleteHero';
import { PublicAthleteDetails } from '../../lib/components/public/PublicAthleteDetails';

export const PublicAthleteProfile: React.FC = () => {
  const { id } = useParams();
  const { token } = useAuthStore();
  const [profile, setProfile] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiClient.get(`/athletes/${id}/public`);
        setProfile(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="text-error">{error || 'Athlete not found'}</p>
        <Link to="/directory">
          <Button>Back to Directory</Button>
        </Link>
      </div>
    );
  }

  const fullName = `${profile.firstName} ${profile.lastName}`;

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
        <div className="flex items-center gap-2 text-sm text-on-surface-muted mb-2">
          <Link to="/directory" className="hover:text-primary transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </Link>
        </div>

        <PublicAthleteHero profile={profile} fullName={fullName} />
        
        <PublicAthleteDetails profile={profile} />
      </main>
    </div>
  );
};

