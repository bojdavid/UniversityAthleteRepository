import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../shared/Button';
import { Trophy } from 'lucide-react';
import { useAuthStore } from '../../../stores/authStore';

export const LandingCTA: React.FC = () => {
  const { token } = useAuthStore();

  return (
    <section className="py-20 bg-gradient-to-r from-[#002147] via-[#001733] to-[#002147] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-[#FFD700] text-[#002147] flex items-center justify-center mx-auto mb-6 shadow-lg">
          <Trophy className="w-7 h-7" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
          Ready to Register as a Varsity Athlete?
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8">
          Join your collegiate sports squad, receive screening notifications, submit achievements, and build your certified sporting dossier.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {!token ? (
            <>
              <Link to="/register">
                <Button variant="accent" size="lg" className="font-extrabold px-8">
                  Create Athlete Account
                </Button>
              </Link>
              <Link to="/directory">
                <Button variant="outline" size="lg" className="font-bold border-white/30 text-white hover:bg-white/10 px-8">
                  Browse Athlete Directory
                </Button>
              </Link>
            </>
          ) : (
            <Link to="/dashboard">
              <Button variant="accent" size="lg" className="font-extrabold px-8">
                Open Athlete Dashboard
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
