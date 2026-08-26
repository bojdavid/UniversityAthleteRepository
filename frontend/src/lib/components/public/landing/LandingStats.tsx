import * as React from 'react';
import { AnimatedCounter } from '../../shared/AnimatedCounter';
import { useLandingStats } from '../../../hooks/public/useLandingStats';

export const LandingStats: React.FC = () => {
  const { stats, isLoading, isFallback } = useLandingStats();

  return (
    <section className="bg-white border-y border-slate-200 py-8 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {/* Registered Athletes */}
          <div className="p-3">
            <p className="text-3xl lg:text-4xl font-extrabold text-[#002147] flex items-center justify-center">
              {isLoading ? (
                <span className="inline-block w-16 h-8 bg-slate-100 rounded-lg animate-pulse" />
              ) : (
                <>
                  <AnimatedCounter
                    end={stats.athletes}
                    duration={2000}
                    separator=","
                  />
                  {isFallback && <span className="text-2xl font-bold ml-0.5">+</span>}
                </>
              )}
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
              Student Athletes
            </p>
          </div>

          {/* Varsity Sports */}
          <div className="p-3">
            <p className="text-3xl lg:text-4xl font-extrabold text-[#002147] flex items-center justify-center">
              {isLoading ? (
                <span className="inline-block w-12 h-8 bg-slate-100 rounded-lg animate-pulse" />
              ) : (
                <>
                  <AnimatedCounter
                    end={stats.sports}
                    duration={2000}
                    separator=","
                  />
                  {isFallback && <span className="text-2xl font-bold ml-0.5">+</span>}
                </>
              )}
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
              Varsity Sports
            </p>
          </div>

          {/* Verified Records */}
          <div className="p-3">
            <p className="text-3xl lg:text-4xl font-extrabold text-[#10B981] flex items-center justify-center">
              {isLoading ? (
                <span className="inline-block w-16 h-8 bg-slate-100 rounded-lg animate-pulse" />
              ) : (
                <AnimatedCounter
                  end={stats.verifiedPercentage}
                  duration={2000}
                  suffix="%"
                />
              )}
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
              Verified Records
            </p>
          </div>

          {/* Sporting Heritage */}
          <div className="p-3">
            <p className="text-3xl lg:text-4xl font-extrabold text-[#FFD700] flex items-center justify-center">
              <span>75+ Yrs</span>
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">
              Sporting Heritage
            </p>
          </div>
        </div>

        {isFallback && !isLoading && (
          <div className="mt-2 text-center">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
              Note: Showing estimated baseline platform statistics
            </span>
          </div>
        )}
      </div>
    </section>
  );
};
