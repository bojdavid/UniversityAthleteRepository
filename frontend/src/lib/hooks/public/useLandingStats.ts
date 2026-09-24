import { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { landingApi } from '../../api/landing';
import type { LandingPageStats } from '../../api/landing';

export const FALLBACK_STATS: LandingPageStats = {
  athletes: 100,
  verifiedRecords: 100,
  verifiedPercentage: 100,
  sports: 10,
  sportsStats: [
    { name: 'Football', athleteCount: 48 },
    { name: 'Basketball', athleteCount: 32 },
    { name: 'Track & Field', athleteCount: 54 },
    { name: 'Tennis', athleteCount: 16 },
    { name: 'Swimming', athleteCount: 24 },
    { name: 'Table Tennis', athleteCount: 18 },
  ],
};

let cachedStats: LandingPageStats | null = null;
let lastFetchTime = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const useLandingStats = () => {
  const [stats, setStats] = useState<LandingPageStats>(FALLBACK_STATS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFallback, setIsFallback] = useState<boolean>(false);
  const toastShownRef = useRef<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      const now = Date.now();
      if (cachedStats && now - lastFetchTime < CACHE_TTL) {
        if (isMounted) {
          setStats(cachedStats);
          setIsLoading(false);
          setIsFallback(false);
        }
        return;
      }

      try {
        setIsLoading(true);
        const data = await landingApi.getStats();
        cachedStats = data;
        lastFetchTime = Date.now();
        
        if (isMounted) {
          setStats(data);
          setIsFallback(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to load landing page stats:', err);
          setIsFallback(true);
          setStats(FALLBACK_STATS);
          if (!toastShownRef.current) {
            toast.error('Could not load live repository statistics. Displaying estimated platform data.');
            toastShownRef.current = true;
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    stats,
    isLoading,
    isFallback,
  };
};
