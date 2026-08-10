import * as React from 'react';
import { useAuthStore } from '../../../lib/stores/authStore';
import { AdminDashboardStats } from '../../../lib/components/admin/AdminDashboardStats';
import { AdminQuickActions } from '../../../lib/components/admin/AdminQuickActions';

import { AdminPendingCoaches } from '../../../lib/components/admin/AdminPendingCoaches';

export const AdminDashboardHome: React.FC = () => {
  useAuthStore();

  return (
    <div className="flex flex-col gap-s4">
      <div>
        <h1 className="text-display font-bold text-primary">Sports Administrator Dashboard</h1>
        <p className="text-on-surface-muted mt-1">Platform overview and management.</p>
      </div>

      <AdminPendingCoaches />

      <AdminDashboardStats />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-s4 mt-s2">
        <AdminQuickActions />
      </div>
    </div>
  );
};

