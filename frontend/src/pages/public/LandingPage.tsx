import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { LandingHeader } from '../../lib/components/public/landing/LandingHeader';
import { LandingHero } from '../../lib/components/public/landing/LandingHero';
import { LandingStats } from '../../lib/components/public/landing/LandingStats';
import { LandingSportsShowcase } from '../../lib/components/public/landing/LandingSportsShowcase';
import { LandingOversight } from '../../lib/components/public/landing/LandingOversight';
import { LandingCTA } from '../../lib/components/public/landing/LandingCTA';
import { LandingFooter } from '../../lib/components/public/landing/LandingFooter';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/directory?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/directory');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans selection:bg-[#002147] selection:text-[#FFD700]">
      <LandingHeader />
      <LandingHero searchQuery={searchQuery} setSearchQuery={setSearchQuery} onSearch={handleSearch} />
      <LandingStats />
      <LandingSportsShowcase />
      <LandingOversight />
      <LandingCTA />
      <LandingFooter />
    </div>
  );
};
