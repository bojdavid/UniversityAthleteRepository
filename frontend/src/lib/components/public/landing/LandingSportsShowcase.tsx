import * as React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, ArrowRight } from 'lucide-react';

const sportsList = [
  { name: 'Football', icon: '⚽', desc: 'Men & Women Varsity Squads', count: '48 Athletes' },
  { name: 'Basketball', icon: '🏀', desc: 'Court Champions & Recruits', count: '32 Athletes' },
  { name: 'Track & Field', icon: '🏃', desc: 'Sprint, Distance & Field Events', count: '54 Athletes' },
  { name: 'Tennis', icon: '🎾', desc: 'Singles & Doubles Roster', count: '16 Athletes' },
  { name: 'Swimming', icon: '🏊', desc: 'Aquatics & Relay Squad', count: '24 Athletes' },
  { name: 'Table Tennis', icon: '🏓', desc: 'Singles & Doubles League', count: '18 Athletes' },
];

export const LandingSportsShowcase: React.FC = () => {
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
          {sportsList.map((sport) => (
            <div
              key={sport.name}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs hover:shadow-md transition-all group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {sport.icon}
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {sport.count}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#002147] group-hover:text-blue-900 transition-colors">
                {sport.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1 mb-6">{sport.desc}</p>
              <Link
                to={`/directory?search=${encodeURIComponent(sport.name)}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] hover:underline"
              >
                <span>View Sport Roster</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
