import * as React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, ArrowRight } from 'lucide-react';
import { AnimatedCounter } from '../../shared/AnimatedCounter';
import { useLandingStats } from '../../../hooks/public/useLandingStats';

const SPORT_META: Record<string, { icon: string; desc: string }> = {
  'Football': { icon: '⚽', desc: 'Men & Women Varsity Squads' },
  'Soccer (Football)': { icon: '⚽', desc: 'Men & Women Varsity Squads' },
  'Basketball': { icon: '🏀', desc: 'Court Champions & Recruits' },
  'Athletics (Track & Field)': { icon: '🏃', desc: 'Sprint, Distance & Field Events' },
  'Track & Field': { icon: '🏃', desc: 'Sprint, Distance & Field Events' },
  'Tennis': { icon: '🎾', desc: 'Singles & Doubles Roster' },
  'Swimming': { icon: '🏊', desc: 'Aquatics & Relay Squad' },
  'Table Tennis': { icon: '🏓', desc: 'Singles & Doubles League' },
  'Judo': { icon: '🥋', desc: 'Martial Arts & Combat Division' },
  'Taekwondo': { icon: '🥋', desc: 'Combat & Forms Team' },
  'Volleyball': { icon: '🏐', desc: 'Spike & Block Collegiate Squad' },
  'Handball': { icon: '🤾', desc: 'Court Speed & Strategy' },
  'Badminton': { icon: '🏸', desc: 'Racket & Shuttle Division' },
  'Chess': { icon: '♟️', desc: 'Grandmaster Tactics & Board Play' },
  'Cricket': { icon: '🏏', desc: 'Wicket & Batting Lineup' },
  'Hockey': { icon: '🏑', desc: 'Field & Stick Squad' },
  'Squash': { icon: '🎾', desc: 'Wall & Speed Court Division' },
};

const DEFAULT_FEATURED_SPORTS = [
  'Soccer (Football)',
  'Basketball',
  'Athletics (Track & Field)',
  'Tennis',
  'Swimming',
  'Table Tennis',
];

export const LandingSportsShowcase: React.FC = () => {
  const { stats, isLoading } = useLandingStats();

  // Pick top sports or default featured sports
  const displaySports = React.useMemo(() => {
    if (stats.sportsStats && stats.sportsStats.length > 0) {
      // Find sports with athlete counts first, then add standard sports
      const sorted = [...stats.sportsStats]
        .filter(s => !s.name.toLowerCase().includes('random'))
        .slice(0, 6);
      if (sorted.length > 0) return sorted;
    }
    return DEFAULT_FEATURED_SPORTS.map(name => ({
      name,
      athleteCount: 0,
    }));
  }, [stats.sportsStats]);

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5" />
            Varsity Sports Catalog
          </div>
          <h2 className="text-3xl font-extrabold text-[#002147] tracking-tight sm:text-4xl">
            Featured Sporting Divisions
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Explore active varsity sports, rosters, and collegiate athlete profiles recognized by the UI Sports Council.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displaySports.map((sport) => {
            const meta = SPORT_META[sport.name] || {
              icon: '🏆',
              desc: 'Official University Sporting Division',
            };

            return (
              <div
                key={sport.name}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all group relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      {meta.icon}
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 flex items-center gap-1">
                      {isLoading ? (
                        <span className="inline-block w-8 h-3 bg-slate-200 rounded animate-pulse" />
                      ) : (
                        <AnimatedCounter
                          end={sport.athleteCount}
                          duration={2000}
                          separator=","
                        />
                      )}
                      <span>Athletes</span>
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#002147] group-hover:text-blue-900 transition-colors">
                    {sport.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 mb-6">{meta.desc}</p>
                </div>
                <Link
                  to={`/directory?search=${encodeURIComponent(sport.name)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] hover:underline pt-2 border-t border-slate-100"
                >
                  <span>View Sport Roster</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
