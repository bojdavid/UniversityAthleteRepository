import * as React from 'react';
import { Card, CardContent } from '../../../components/common/Card';
import { Button } from '../../../components/common/Button';
import { Search, Filter, UserPlus } from 'lucide-react';
import { Input } from '../../../components/common/Input';
import { AdminUserTable } from '../../../components/admin/AdminUserTable';

import { apiClient } from '../../../lib/api/client';
import { Spinner } from '../../../components/common/Spinner';

export const AdminUserManagement: React.FC = () => {
  const [users, setUsers] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-s4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-display font-bold text-primary">User Management</h1>
          <p className="text-on-surface-muted mt-1">Manage athletes, coaches, and administrators.</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-on-surface-muted" />
            <Input className="pl-9" placeholder="Search users..." />
          </div>
          <Button variant="secondary" leftIcon={<Filter className="w-4 h-4" />}>
            Filters
          </Button>
          <Button leftIcon={<UserPlus className="w-4 h-4" />}>
            Add User
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <AdminUserTable users={users} />
        </CardContent>
      </Card>
    </div>
  );
};

