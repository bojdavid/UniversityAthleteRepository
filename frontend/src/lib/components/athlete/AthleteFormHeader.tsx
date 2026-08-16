import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

interface AthleteFormHeaderProps {
  title: string;
  description?: string;
}

export const AthleteFormHeader: React.FC<AthleteFormHeaderProps> = ({ title, description }) => {
  return (
    <div className="border-b border-slate-200 pb-5">
      <Link to="/dashboard/forms" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] hover:text-blue-900 transition-colors mb-3">
        <ArrowLeft className="w-4 h-4" />
        Back to Clearance Forms
      </Link>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-xl bg-[#002147] text-[#FFD700] flex items-center justify-center font-bold text-xs shrink-0">
          <FileText className="w-4 h-4" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">{title}</h1>
      </div>
      {description && (
        <p className="text-xs text-slate-600 mt-2 bg-[#E4F1FF]/60 p-3.5 rounded-2xl border border-[#002147]/10 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

