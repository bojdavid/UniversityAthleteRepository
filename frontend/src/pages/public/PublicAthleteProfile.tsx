import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../../lib/components/shared/Button';
import { ArrowLeft, Compass, LayoutDashboard, LogIn } from 'lucide-react';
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
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-3">
        <Spinner size="lg" />
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Loading Varsity Profile…</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mb-4 shadow-sm">
          <ArrowLeft className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-extrabold text-[#002147] mb-1">Athlete Record Not Found</h2>
        <p className="text-xs text-slate-500 max-w-sm mb-6">{error || 'This student-athlete profile may be private or undergoing verification.'}</p>
        <Link to="/directory">
          <Button variant="primary" size="sm" className="font-bold gap-2">
            <Compass className="w-4 h-4" />
            <span>Return to Directory</span>
          </Button>
        </Link>
      </div>
    );
  }

  const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'Student Athlete';

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      {/* Top University Public Header */}
      <header className="h-16 bg-white border-b border-slate-200/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 shadow-2xs">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-[#002147] flex items-center justify-center text-[#FFD700] shadow-xs group-hover:bg-[#001733] transition-colors">
            <span className="font-extrabold text-sm tracking-wider">UI</span>
          </div>
          <div>
            <h1 className="text-[15px] font-extrabold text-[#002147] tracking-tight leading-tight">Athlete Repository</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">University of Ibadan</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link to="/directory">
            <Button variant="ghost" size="sm" className="text-xs font-bold gap-1.5 text-slate-600 hover:text-[#002147]">
              <Compass className="w-4 h-4" />
              <span className="hidden sm:inline">Directory</span>
            </Button>
          </Link>
          {!token ? (
            <Link to="/login">
              <Button variant="primary" size="sm" className="text-xs font-bold gap-1.5 shadow-xs">
                <LogIn className="w-3.5 h-3.5" />
                <span>Portal Sign In</span>
              </Button>
            </Link>
          ) : (
            <Link to="/dashboard">
              <Button variant="accent" size="sm" className="text-xs font-bold gap-1.5 shadow-xs">
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>My Dashboard</span>
              </Button>
            </Link>
          )}
        </nav>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link 
            to="/directory" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] hover:text-blue-900 bg-white border border-slate-200/80 px-3 py-1.5 rounded-full shadow-2xs transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Athlete Directory</span>
          </Link>
        </div>

        {/* Hero Banner Component */}
        <PublicAthleteHero profile={profile} fullName={fullName} />
        
        {/* Details & Leadership Showcase Component */}
        <PublicAthleteDetails profile={profile} />
      </main>

      {/* Public Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-6 mt-12 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-600">University of Ibadan Sports Directorate &bull; Official Athlete Repository</p>
        <p className="text-[11px] text-slate-400 mt-1">&copy; {new Date().getFullYear()} University of Ibadan Athletics. All verified rights reserved.</p>
      </footer>
    </div>
  );
};
