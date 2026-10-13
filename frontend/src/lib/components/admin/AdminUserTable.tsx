import * as React from 'react';
import { Badge } from '../shared/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../shared/Table';
import { Button } from '../shared/Button';
import { MoreVertical, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../shared/Card';

interface User {
  name: string;
  email: string;
  role: string;
  status: string;
  date: string;
}

interface AdminUserTableProps {
  users: User[];
}

interface StatusBadgeConfig {
  variant: 'verified' | 'pending' | 'suspended' | 'default';
  label: string;
  icon?: React.ReactNode;
}

const getUserStatusBadge = (status?: string): StatusBadgeConfig => {
  const normalized = (status || '').toLowerCase().trim();

  if (normalized === 'active') {
    return {
      variant: 'verified',
      label: 'Active',
      icon: <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" />,
    };
  }

  if (
    normalized === 'pending_verification' ||
    normalized === 'pending' ||
    normalized === 'unverified'
  ) {
    return {
      variant: 'pending',
      label: 'Unverified',
    };
  }

  if (normalized === 'suspended') {
    return {
      variant: 'suspended',
      label: 'Suspended',
    };
  }

  if (normalized === 'inactive') {
    return {
      variant: 'default',
      label: 'Inactive',
    };
  }

  return {
    variant: 'default',
    label: (status || 'Unknown').replace(/_/g, ' '),
  };
};

export const AdminUserTable: React.FC<AdminUserTableProps> = ({ users }) => {
  return (
    <>
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User Identification</TableHead>
              <TableHead>System Role</TableHead>
              <TableHead>Account Status</TableHead>
              <TableHead>Registration Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, i) => {
              const statusBadge = getUserStatusBadge(user.status);
              
              return (
                <TableRow key={i} className="hover:bg-slate-50/80 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-xs shadow-xs border border-slate-200 shrink-0">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-[#002147] truncate">{user.name}</div>
                        <div className="text-xs text-slate-500 truncate">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E4F1FF] text-[#002147] border border-[#002147]/15 capitalize">
                      {user.role.replace('_', ' ')}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadge.variant} className="text-[11px] font-bold">
                      {statusBadge.icon}
                      {statusBadge.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-medium text-slate-600">{user.date}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="px-2 text-slate-500 hover:text-[#002147]">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="flex flex-col gap-4 md:hidden p-4">
        {users.map((user, i) => {
          const statusBadge = getUserStatusBadge(user.status);

          return (
            <Card key={i} className="bg-white border border-slate-200 shadow-xs rounded-xl overflow-hidden">
              <CardContent className="p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-sm text-[#002147] truncate">{user.name}</span>
                      <span className="text-xs text-slate-500 truncate">{user.email}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="px-2 -mr-2">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                  <span className="px-2 py-0.5 rounded-full bg-[#E4F1FF] text-[#002147] font-bold capitalize">
                    {user.role.replace('_', ' ')}
                  </span>
                  <Badge variant={statusBadge.variant} className="text-[11px] font-bold">
                    {statusBadge.icon}
                    {statusBadge.label}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
};

