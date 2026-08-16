import * as React from 'react';
import { Search } from 'lucide-react';

interface DirectoryFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  selectedSport: string;
  onSportChange: (val: string) => void;
  selectedStatus: string;
  onStatusChange: (val: string) => void;
  availableSports: string[];
}

export const DirectoryFilterBar: React.FC<DirectoryFilterBarProps> = ({
  search,
  onSearchChange,
  selectedSport,
  onSportChange,
  selectedStatus,
  onStatusChange,
  availableSports,
}) => {
  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-4">
      {/* Search Input */}
      <div className="md:col-span-6 relative">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
          Search Athletes
        </label>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, matric number, faculty, or sport..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#002147] focus:ring-1 focus:ring-[#002147] transition-all"
          />
        </div>
      </div>

      {/* Sport Filter */}
      <div className="md:col-span-3">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
          Sport Division
        </label>
        <select
          value={selectedSport}
          onChange={(e) => onSportChange(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-[#002147] focus:ring-1 focus:ring-[#002147] transition-all font-medium"
        >
          <option value="all">All Sports ({availableSports.length})</option>
          {availableSports.map((sport) => (
            <option key={sport} value={sport}>{sport}</option>
          ))}
        </select>
      </div>

      {/* Status Filter */}
      <div className="md:col-span-3">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
          Verification Status
        </label>
        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-[#002147] focus:ring-1 focus:ring-[#002147] transition-all font-medium"
        >
          <option value="all">All Statuses</option>
          <option value="approved">Verified / Approved Only</option>
          <option value="pending">Pending Verification</option>
        </select>
      </div>
    </div>
  );
};
