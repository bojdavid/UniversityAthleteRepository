import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../shared/Button';
import { Trophy, Search } from 'lucide-react';

interface LandingHeroProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSearch: (e: React.FormEvent) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  searchQuery,
  setSearchQuery,
  onSearch,
}) => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#002147] to-[#001733] text-white py-20 lg:py-28">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#FFD700] text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-xs">
          <Trophy className="w-3.5 h-3.5" />
          Official University Sports Registry
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6">
          University of Ibadan <br className="hidden sm:inline" />
          <span className="text-[#FFD700]">Student-Athlete Repository</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          A centralized, authoritative digital ecosystem for managing collegiate athletes, dynamic registration forms, sport rosters, and forensic achievements.
        </p>

        <form onSubmit={onSearch} className="max-w-2xl mx-auto mb-10">
          <div className="relative flex items-center shadow-2xl rounded-2xl bg-white p-2 border border-slate-200">
            <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search athlete by name, matric no, or sport..."
              className="w-full px-3 py-2.5 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 bg-transparent border-none focus:outline-none focus:ring-0"
            />
            <Button type="submit" variant="primary" size="md" className="shrink-0 px-6 py-2.5 rounded-xl font-bold">
              Search Registry
            </Button>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-300">
          <span>Popular Searches:</span>
          {['Football', 'Basketball', 'Track & Field', 'Verified Athletes'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => navigate(`/directory?search=${encodeURIComponent(tag)}`)}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
