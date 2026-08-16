import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../shared/Button';
import { ArrowRight } from 'lucide-react';
import { useAuthStore } from '../../../stores/authStore';

export const LandingHeader: React.FC = () => {
  const { token } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3.5 group">
          <div className="w-10 h-10 rounded-xl bg-[#002147] flex items-center justify-center text-white shadow-sm group-hover:bg-[#001733] transition-all">
            <span className="font-extrabold text-base tracking-wider text-[#FFD700]">UI</span>
          </div>
          <div>
            <span className="text-base font-extrabold text-[#002147] tracking-tight block">Athlete Repository</span>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">University of Ibadan</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/directory" className="text-sm font-semibold text-slate-600 hover:text-[#002147] transition-colors">
            Directory
          </Link>
          <Link to="/directory" className="text-sm font-semibold text-slate-600 hover:text-[#002147] transition-colors">
            Sports & Teams
          </Link>
          <a href="#about" className="text-sm font-semibold text-slate-600 hover:text-[#002147] transition-colors">
            Institutional Oversight
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {!token ? (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="font-semibold text-slate-700 hover:text-[#002147]">
                  Sign In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm" className="font-semibold">
                  Register
                </Button>
              </Link>
            </>
          ) : (
            <Link to="/dashboard">
              <Button variant="primary" size="sm" className="font-semibold gap-2" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Go to Dashboard
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
