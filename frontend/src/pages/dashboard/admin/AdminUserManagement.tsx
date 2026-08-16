import * as React from 'react';
import { Button } from '../../../lib/components/shared/Button';
import { Search, UserPlus, Users } from 'lucide-react';
import { AdminUserTable } from '../../../lib/components/admin/AdminUserTable';
import { Spinner } from '../../../lib/components/shared/Spinner';
import { useAdminUserManagement } from '../../../lib/hooks/admin/useAdminUserManagement';

export const AdminUserManagement: React.FC = () => {
  const { users, loading } = useAdminUserManagement();
  const [search, setSearch] = React.useState('');

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 gap-3">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-slate-500">Loading user registry...</p>
      </div>
    );
  }

  const filteredUsers = (users || []).filter((u: any) => 
    u.name?.toLowerCase().includes(search.toLowerCase()) || 
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4F1FF] text-[#002147] text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            Institutional User Management
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#002147] tracking-tight">
            Users & Roles Directory
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Govern registered athletes, coaches, and sports administrator accounts.
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#002147] focus:ring-1 focus:ring-[#002147] transition-all shadow-xs" 
              placeholder="Search by name, email, role..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="primary" size="sm" className="font-bold text-xs shrink-0" leftIcon={<UserPlus className="w-4 h-4" />}>
            Add User
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <AdminUserTable users={filteredUsers} />
      </div>
    </div>
  );
};

