import * as React from 'react';
import { Badge } from '../common/Badge';
import { Table } from '../common/Table';
import { Button } from '../common/Button';
import { MoreVertical } from 'lucide-react';
import { Card, CardContent } from '../common/Card';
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

export const AdminUserTable: React.FC<AdminUserTableProps> = ({ users }) => {
  return (
    <>
      <div className="hidden md:block">
        <Table>
          <thead>
        <tr className="border-b border-border bg-surface-hover">
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">User</th>
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Role</th>
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Status</th>
          <th className="text-left p-s3 text-sm font-semibold text-on-surface-muted">Joined</th>
          <th className="text-right p-s3 text-sm font-semibold text-on-surface-muted">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, i) => (
          <tr key={i} className="border-b border-border hover:bg-surface-hover/50 transition-colors">
            <td className="p-s3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-primary">{user.name}</div>
                  <div className="text-xs text-on-surface-muted">{user.email}</div>
                </div>
              </div>
            </td>
            <td className="p-s3 text-sm text-on-surface-muted">{user.role}</td>
            <td className="p-s3">
              <Badge variant={user.status === 'Active' ? 'verified' : 'pending'}>
                {user.status}
              </Badge>
            </td>
            <td className="p-s3 text-sm text-on-surface-muted">{user.date}</td>
            <td className="p-s3 text-right">
              <Button variant="ghost" size="sm" className="px-2">
                <MoreVertical className="w-4 h-4 text-on-surface-muted" />
              </Button>
            </td>
          </tr>
        ))}
        </tbody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="flex flex-col gap-4 md:hidden">
        {users.map((user, i) => (
          <Card key={i} className="bg-surface border border-border shadow-sm">
            <CardContent className="p-s4 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-primary">{user.name}</span>
                    <span className="text-sm text-on-surface-muted">{user.email}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="px-2 -mr-2">
                  <MoreVertical className="w-4 h-4 text-on-surface-muted" />
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-sm pt-2 border-t border-border">
                <div>
                  <div className="text-on-surface-muted font-medium mb-1">Role</div>
                  <div className="capitalize">{user.role.replace('_', ' ')}</div>
                </div>
                <div>
                  <div className="text-on-surface-muted font-medium mb-1">Joined</div>
                  <div>{user.date}</div>
                </div>
              </div>

              <div className="pt-2">
                <Badge variant={user.status === 'Active' ? 'verified' : 'pending'}>
                  {user.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};
