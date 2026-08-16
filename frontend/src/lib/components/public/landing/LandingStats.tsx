import * as React from 'react';

export const LandingStats: React.FC = () => {
  return (
    <section className="bg-white border-y border-slate-200 py-8 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="p-3">
          <p className="text-3xl lg:text-4xl font-extrabold text-[#002147]">1,200+</p>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">Student Athletes</p>
        </div>
        <div className="p-3">
          <p className="text-3xl lg:text-4xl font-extrabold text-[#002147]">18</p>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">Varsity Sports</p>
        </div>
        <div className="p-3">
          <p className="text-3xl lg:text-4xl font-extrabold text-[#10B981]">100%</p>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">Verified Records</p>
        </div>
        <div className="p-3">
          <p className="text-3xl lg:text-4xl font-extrabold text-[#FFD700]">75+ Yrs</p>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1">Sporting Heritage</p>
        </div>
      </div>
    </section>
  );
};
