import * as React from 'react';
import { Search, Users } from 'lucide-react';

interface CoachRosterHeaderProps {
  totalAthletes: number;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  filterStatus: string;
  onFilterStatusChange: (status: string) => void;
}

export const CoachRosterHeader: React.FC<CoachRosterHeaderProps> = ({
  totalAthletes,
  searchQuery,
  onSearchQueryChange,
  filterStatus,
  onFilterStatusChange,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
          <Users className="w-3.5 h-3.5" />
          Squad Roster Management
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
          Team Athlete Roster
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage athletes assigned to your varsity sporting division, verify profiles, and manage active statuses.
        </p>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#002147] focus:ring-1 focus:ring-[#002147] transition-all shadow-xs"
            placeholder="Search by name or matric..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
          />
        </div>
        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => onFilterStatusChange(e.target.value)}
            className="px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 bg-white text-slate-700 focus:outline-none focus:border-[#002147] focus:ring-1 focus:ring-[#002147] cursor-pointer shadow-xs"
          >
            <option value="all">All Athletes ({totalAthletes})</option>
            <option value="pending">Pending Approval</option>
            <option value="verified">Verified</option>
            <option value="active">Active Squad</option>
            <option value="graduated">Graduated</option>
          </select>
        </div>
      </div>
    </div>
  );
};
