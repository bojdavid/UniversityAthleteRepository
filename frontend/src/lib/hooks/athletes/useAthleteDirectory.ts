import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { athletesApi } from '../../api/athletes';
import { sportsApi } from '../../api/sports';
import { useDebouncedValue } from '../useDebouncedValue';

export const DIRECTORY_PAGE_SIZE = 24; // divisible by 1/2/3-column grid layouts

/**
 * Public athlete directory with server-side search/filters and "Load more".
 *
 * Previously this fetched `/athletes` once with no limit, so only the backend's
 * default page (10) was ever shown and client-side filters only saw those 10.
 */
export const useAthleteDirectory = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') || '';

  const [athletes, setAthletes] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [search, setSearch] = useState(initialQuery);
  const [selectedSport, setSelectedSport] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [availableSports, setAvailableSports] = useState<string[]>([]);

  const debouncedSearch = useDebouncedValue(search.trim());
  // Guards against out-of-order responses when filters change quickly
  const requestIdRef = useRef(0);

  const buildParams = useCallback(
    (offset: number) => ({
      limit: DIRECTORY_PAGE_SIZE,
      offset,
      search: debouncedSearch || undefined,
      sport: selectedSport !== 'all' ? selectedSport : undefined,
      status: selectedStatus !== 'all' ? selectedStatus : undefined,
    }),
    [debouncedSearch, selectedSport, selectedStatus],
  );

  // Reset & load the first page whenever search/filters change
  useEffect(() => {
    const requestId = ++requestIdRef.current;
    setLoading(true);

    athletesApi
      .getAll(buildParams(0))
      .then((res) => {
        if (requestId !== requestIdRef.current) return;
        const page = res?.data || [];
        setAthletes(page);
        setTotal(res?.meta?.total ?? page.length);
      })
      .catch((err) => {
        if (requestId === requestIdRef.current) console.error('Failed to fetch athletes', err);
      })
      .finally(() => {
        if (requestId === requestIdRef.current) setLoading(false);
      });
  }, [buildParams]);

  // Sport filter options come from the full sports catalogue, not just loaded athletes
  useEffect(() => {
    sportsApi
      .getAll()
      .then((sports) => setAvailableSports((sports || []).map((s: any) => s.name).filter(Boolean)))
      .catch((err) => console.error('Failed to fetch sports', err));
  }, []);

  const hasMore = athletes.length < total;

  const loadMore = useCallback(async () => {
    if (loadingMore || loading || !hasMore) return;
    const requestId = requestIdRef.current;
    setLoadingMore(true);
    try {
      const res = await athletesApi.getAll(buildParams(athletes.length));
      if (requestId !== requestIdRef.current) return; // filters changed mid-flight
      const page = res?.data || [];
      setAthletes((prev) => {
        // De-dupe in case new athletes registered between page requests
        const seen = new Set(prev.map((a) => a.id));
        return [...prev, ...page.filter((a: any) => !seen.has(a.id))];
      });
      setTotal(res?.meta?.total ?? total);
    } catch (err) {
      console.error('Failed to load more athletes', err);
    } finally {
      setLoadingMore(false);
    }
  }, [athletes.length, buildParams, hasMore, loading, loadingMore, total]);

  const resetFilters = () => {
    setSearch('');
    setSelectedSport('all');
    setSelectedStatus('all');
  };

  return {
    athletes,
    // Filtering now happens on the server; kept for backwards compatibility
    filteredAthletes: athletes,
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
  };
};
