import { useState, useEffect } from 'react';
import { usersApi } from '../../api/users';
import { useDebouncedValue } from '../useDebouncedValue';

export const ADMIN_USERS_PAGE_SIZE = 20;

const formatUser = (user: any) => {
  const profile = user.athleteProfile || user.coachProfile || user.adminProfile;
  const firstName = profile?.firstName || user.firstName || '';
  const lastName = profile?.lastName || user.lastName || '';
  return {
    id: user.id,
    name: `${firstName} ${lastName}`.trim() || user.email,
    email: user.email,
    role: user.role,
    status: user.accountStatus,
    date: new Date(user.createdAt).toLocaleDateString(),
  };
};

/**
 * Server-side paginated user registry.
 * Search is debounced and executed on the backend so it covers every user,
 * not just the rows currently loaded.
 */
export const useAdminUserManagement = (pageSize: number = ADMIN_USERS_PAGE_SIZE) => {
  const [users, setUsers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);

  const debouncedSearch = useDebouncedValue(search.trim());

  // Jump back to the first page whenever the search term changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    let cancelled = false;

    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await usersApi.getPage({
          limit: pageSize,
          offset: (page - 1) * pageSize,
          search: debouncedSearch || undefined,
        });
        if (cancelled) return;
        setUsers((res.data || []).map(formatUser));
        setTotal(res.meta?.total ?? res.data?.length ?? 0);
      } catch (err) {
        if (!cancelled) console.error('Failed to fetch users', err);
      } finally {
        if (!cancelled) {
          setLoading(false);
          setInitialLoad(false);
        }
      }
    };

    fetchUsers();
    return () => {
      cancelled = true;
    };
  }, [page, pageSize, debouncedSearch]);

  return {
    users,
    total,
    page,
    setPage,
    pageSize,
    search,
    setSearch,
    loading,
    initialLoad,
  };
};
