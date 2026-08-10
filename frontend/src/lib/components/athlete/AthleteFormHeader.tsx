import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../common/Button';

interface AthleteFormHeaderProps {
  title: string;
  description?: string;
}

export const AthleteFormHeader: React.FC<AthleteFormHeaderProps> = ({ title, description }) => {
  const navigate = useNavigate();

  return (
    <div className="mb-4">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-2">
        ← Back to Forms
      </Button>
      <h1 className="text-display font-bold text-primary">{title}</h1>
      {description && <p className="text-on-surface-muted mt-2">{description}</p>}
    </div>
  );
};
