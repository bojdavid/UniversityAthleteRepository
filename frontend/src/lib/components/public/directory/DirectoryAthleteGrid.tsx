import * as React from 'react';
import { Button } from '../../shared/Button';
import { Spinner } from '../../shared/Spinner';
import { Search, RotateCcw } from 'lucide-react';
import { DirectoryAthleteCard } from './DirectoryAthleteCard';

interface DirectoryAthleteGridProps {
  loading: boolean;
  athletes: any[];
  onReset: () => void;
}

export const DirectoryAthleteGrid: React.FC<DirectoryAthleteGridProps> = ({
  loading,
  athletes,
  onReset,
}) => {
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-24 gap-4">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading athlete registry...</p>
      </div>
    );
  }

  if (athletes.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto shadow-xs">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
          <Search className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-[#002147] mb-1">No athletes matching criteria</h3>
        <p className="text-sm text-slate-500 mb-6">
          Try adjusting your search terms or clearing the selected division filters.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          leftIcon={<RotateCcw className="w-4 h-4" />}
        >
          Reset All Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {athletes.map((athlete) => (
        <DirectoryAthleteCard key={athlete.id} athlete={athlete} />
      ))}
    </div>
  );
};
