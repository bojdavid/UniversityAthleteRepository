import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { Spinner } from '../common/Spinner';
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
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <Link to="/dashboard/registrations">
          <Button variant="ghost" className="px-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-display font-bold text-primary">Form Responses</h1>
          <p className="text-on-surface-muted mt-1">{formTitle}</p>
        </div>
      </div>
      <Button 
        className="flex items-center gap-2" 
        onClick={onExport}
        disabled={disabledExport || exporting}
      >
        {exporting ? <Spinner className="w-4 h-4" /> : <Download className="w-5 h-5" />}
        Download CSV
      </Button>
    </div>
  );
};
