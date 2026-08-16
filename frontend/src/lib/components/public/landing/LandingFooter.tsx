import * as React from 'react';
import { Link } from 'react-router-dom';

export const LandingFooter: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#002147] flex items-center justify-center text-white">
            <span className="font-extrabold text-xs text-[#FFD700]">UI</span>
          </div>
          <div>
            <p className="text-xs font-extrabold text-[#002147]">University of Ibadan Sports Council</p>
            <p className="text-[10px] text-slate-400">Official Student-Athlete Repository System &copy; {new Date().getFullYear()}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs font-semibold text-slate-500">
          <Link to="/directory" className="hover:text-[#002147]">
            Directory
          </Link>
          <Link to="/login" className="hover:text-[#002147]">
            Portal Login
          </Link>
          <Link to="/register" className="hover:text-[#002147]">
            New Registration
          </Link>
        </div>
      </div>
    </footer>
  );
};
