import * as React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../lib/components/common/Button';
import { Card, CardHeader, CardTitle, CardDescription } from '../../lib/components/common/Card';
import { Shield, Users, Trophy } from 'lucide-react';
import { useAuthStore } from '../../lib/stores/authStore';

export const LandingPage: React.FC = () => {
  const { token } = useAuthStore();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-s4 lg:px-s5">
        <div className="flex items-center gap-2">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="text-h3 font-bold text-primary">AthleteRepo</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Link to="/directory" className="text-sm font-medium text-on-surface-muted hover:text-primary transition-colors">
            Athletes Directory
          </Link>
          {!token ? (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          ) : (
            <Link to="/dashboard">
              <Button size="sm">Dashboard</Button>
            </Link>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-s4 py-s5 lg:py-20 bg-ui-blue-tint/30">
        <h2 className="text-display font-extrabold text-primary max-w-4xl tracking-tight">
          Digital Repository for Student Athlete Profiles
        </h2>
        <p className="mt-s3 text-h3 text-on-surface-muted max-w-2xl font-normal">
          A centralized platform to manage athletic achievements, team rosters, and competition registrations securely and efficiently.
        </p>
        <div className="mt-s4 flex items-center gap-4">
          <Link to="/register">
            <Button size="lg" className="text-lg">Get Started</Button>
          </Link>
          <Link to="/directory">
            <Button size="lg" variant="secondary" className="text-lg">Browse Athletes</Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-s5 px-s4 lg:px-s5 max-w-max-width mx-auto grid grid-cols-1 md:grid-cols-3 gap-s4">
        <Card className="border-none shadow-none bg-surface/50">
          <CardHeader>
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <CardTitle>Track Achievements</CardTitle>
            <CardDescription>Comprehensive tracking of athletic records and competition history.</CardDescription>
          </CardHeader>
        </Card>
        <Card className="border-none shadow-none bg-surface/50">
          <CardHeader>
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-success" />
            </div>
            <CardTitle>Role-Based Security</CardTitle>
            <CardDescription>Strict access controls ensuring data privacy for athletes and coaches.</CardDescription>
          </CardHeader>
        </Card>
        <Card className="border-none shadow-none bg-surface/50">
          <CardHeader>
            <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-warning" />
            </div>
            <CardTitle>Team Management</CardTitle>
            <CardDescription>Efficient tools for coaches and captains to manage team rosters.</CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-s4 text-center text-on-surface-muted">
        <p className="text-sm">© {new Date().getFullYear()} Athlete Repository. All rights reserved.</p>
      </footer>
    </div>
  );
};
