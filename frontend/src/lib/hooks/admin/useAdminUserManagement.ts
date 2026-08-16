import { useState, useEffect } from 'react';
import { apiClient } from '../../api/client';

export const useAdminUserManagement = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await apiClient.get('/users?limit=100');
        const formattedUsers = res.data.data.map((user: any) => ({
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
          email: user.email,
          role: user.role,
          status: user.accountStatus,
          date: new Date(user.createdAt).toLocaleDateString(),
        }));
        setUsers(formattedUsers);
      } catch (err) {
        console.error('Failed to fetch users', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return { users, loading };
};
