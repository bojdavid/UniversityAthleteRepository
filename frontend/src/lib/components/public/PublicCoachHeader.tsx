import * as React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { Button } from '../common/Button';

interface PublicCoachHeaderProps {
  token: string | null;
}

export const PublicCoachHeader: React.FC<PublicCoachHeaderProps> = ({ token }) => {
  return (
    <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-s4 lg:px-s5">
      <Link to="/" className="flex items-center gap-2">
        <Shield className="w-8 h-8 text-primary" />
        <h1 className="text-h3 font-bold text-primary">AthleteRepo</h1>
      </Link>
      <nav className="flex items-center gap-4">
        {!token ? (
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
        ) : (
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">Dashboard</Button>
          </Link>
        )}
      </nav>
    </header>
  );
};
