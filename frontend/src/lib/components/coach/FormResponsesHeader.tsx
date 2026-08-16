import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../shared/Button';
import { Spinner } from '../shared/Spinner';
import { ArrowLeft, Download } from 'lucide-react';

interface FormResponsesHeaderProps {
  formTitle: string;
  exporting: boolean;
  disabledExport: boolean;
  onExport: () => void;
}

export const FormResponsesHeader: React.FC<FormResponsesHeaderProps> = ({
  formTitle,
  exporting,
  disabledExport,
  onExport,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <Link to="/dashboard/registrations" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] hover:text-blue-900 transition-colors mb-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Registration Catalog
        </Link>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
            Form Submissions & Dossiers
          </h1>
        </div>
        <p className="text-slate-500 text-xs font-semibold mt-1 font-mono">
          {formTitle}
        </p>
      </div>
      <Button 
        variant="accent"
        size="sm"
        className="flex items-center gap-2 text-xs font-bold shadow-xs" 
        onClick={onExport}
        disabled={disabledExport || exporting}
      >
        {exporting ? <Spinner className="w-4 h-4" /> : <Download className="w-4 h-4" />}
        Export Submissions (CSV)
      </Button>
    </div>
  );
};

