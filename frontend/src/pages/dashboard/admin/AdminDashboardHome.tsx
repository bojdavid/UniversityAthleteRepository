import * as React from 'react';
import { useAuthStore } from '../../../lib/stores/authStore';
import { AdminDashboardStats } from '../../../lib/components/admin/AdminDashboardStats';
import { AdminQuickActions } from '../../../lib/components/admin/AdminQuickActions';
import { useAdminUserManagement } from '../../../lib/hooks/admin/useAdminUserManagement';
import { useAdminSportsManagement } from '../../../lib/hooks/admin/useAdminSportsManagement';

import { AdminPendingCoaches } from '../../../lib/components/admin/AdminPendingCoaches';

export const AdminDashboardHome: React.FC = () => {
  useAuthStore();
  
  // Only the count is needed here, so request a single row and read meta.total
  const { total: totalUsers } = useAdminUserManagement(1);
  const { sports } = useAdminSportsManagement();

  return (
    <div className="flex flex-col gap-s4">
      <div>
        <h1 className="text-display font-bold text-primary">Sports Administrator Dashboard</h1>
        <p className="text-on-surface-muted mt-1">Platform overview and management.</p>
      </div>

      <AdminPendingCoaches />

      <AdminDashboardStats 
        totalUsers={totalUsers} 
        totalSports={sports.length} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-s4 mt-s2">
        <AdminQuickActions />
      </div>
    </div>
  );
};

