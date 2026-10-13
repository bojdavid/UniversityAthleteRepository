import * as React from 'react';
import { ChevronDown, Compass } from 'lucide-react';
import { Button } from '../../lib/components/shared/Button';
import { Spinner } from '../../lib/components/shared/Spinner';
import { useAthleteDirectory } from '../../lib/hooks/athletes/useAthleteDirectory';
import { DirectoryHeader } from '../../lib/components/public/directory/DirectoryHeader';
import { DirectoryFilterBar } from '../../lib/components/public/directory/DirectoryFilterBar';
import { DirectoryAthleteGrid } from '../../lib/components/public/directory/DirectoryAthleteGrid';
import { LandingFooter } from '../../lib/components/public/landing/LandingFooter';

export const AthleteDirectory: React.FC = () => {
  const {
    filteredAthletes,
    availableSports,
    total,
    hasMore,
    loadMore,
    loading,
    loadingMore,
    search,
    setSearch,
    selectedSport,
    setSelectedSport,
    selectedStatus,
    setSelectedStatus,
    resetFilters,
  } = useAthleteDirectory();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans selection:bg-[#002147] selection:text-[#FFD700]">
      <DirectoryHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              Public Verification Registry
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#002147] tracking-tight">
              Student-Athlete Directory
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Comprehensive public registry of collegiate athletes across all faculties and sporting divisions.
            </p>
          </div>
          <div className="text-xs font-bold text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-xs shrink-0">
            Showing <span className="text-[#002147] font-extrabold">{filteredAthletes.length}</span>
            {' '}of <span className="text-[#002147] font-extrabold">{total}</span> Athletes
          </div>
        </div>

        {/* Filter Bar */}
        <DirectoryFilterBar
          search={search}
          onSearchChange={setSearch}
          selectedSport={selectedSport}
          onSportChange={setSelectedSport}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          availableSports={availableSports}
        />

        {/* Athlete Cards Grid */}
        <DirectoryAthleteGrid
          loading={loading}
          athletes={filteredAthletes}
          onReset={resetFilters}
        />

        {/* Load More */}
        {!loading && hasMore && (
          <div className="flex flex-col items-center gap-2 pt-2">
            <Button
              id="directory-load-more"
              variant="outline"
              size="md"
              onClick={loadMore}
              disabled={loadingMore}
              leftIcon={loadingMore ? <Spinner size="sm" /> : <ChevronDown className="w-4 h-4" />}
              className="min-w-48 font-bold"
            >
              {loadingMore ? 'Loading…' : 'Load more athletes'}
            </Button>
            <p className="text-xs text-slate-500">
              {total - filteredAthletes.length} more to show
            </p>
          </div>
        )}
      </main>

      <LandingFooter />
    </div>
  );
};
