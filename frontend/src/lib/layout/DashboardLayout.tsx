import * as React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { Button } from '../../lib/components/common/Button';
import { LogOut, Home, Users, Settings, ClipboardList, Shield, Menu, X } from 'lucide-react';
import { cn } from '../utils/cn';

export const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    const role = user?.role;
    const items = [{ name: 'Dashboard', path: '/dashboard', icon: <Home className="w-5 h-5" /> }];

    if (role === 'sports_admin') {
      items.push(
        { name: 'User Management', path: '/dashboard/users', icon: <Users className="w-5 h-5" /> },
        { name: 'Sports Management', path: '/dashboard/sports', icon: <Settings className="w-5 h-5" /> },
        { name: 'Audit & Review', path: '/dashboard/audit', icon: <Shield className="w-5 h-5" /> }
      );
    } else if (role === 'coach') {
      items.push(
        { name: 'My Roster', path: '/dashboard/roster', icon: <Users className="w-5 h-5" /> },
        { name: 'Registrations', path: '/dashboard/registrations', icon: <ClipboardList className="w-5 h-5" /> },
        { name: 'Edit Profile', path: '/dashboard/profile/coach/edit', icon: <Settings className="w-5 h-5" /> }
      );
    } else if (role === 'athlete') {
      items.push(
        { name: 'My Forms', path: '/dashboard/forms', icon: <ClipboardList className="w-5 h-5" /> },
        { name: 'My Team Members', path: '/dashboard/members', icon: <Users className="w-5 h-5" /> },
        { name: 'Edit Profile', path: '/dashboard/profile/athlete/edit', icon: <Settings className="w-5 h-5" /> }
      );
    }

    return items;
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden relative">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border h-full flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-s4 border-b border-border flex items-center justify-between">
          <div>
            <h1 className="text-h3 font-bold text-primary">AthleteRepo</h1>
            <p className="text-sm text-on-surface-muted capitalize mt-1">{user?.role.replace('_', ' ').toLowerCase()}</p>
          </div>
          <button 
            className="md:hidden p-1 text-on-surface-muted hover:bg-surface-hover rounded-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-s3 px-s2 flex flex-col gap-1">
          {getNavItems().map((item) => {
            const isActive = item.path === '/dashboard' 
              ? location.pathname === '/dashboard' 
              : location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-s3 py-2.5 rounded-md font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-on-surface-muted hover:bg-surface-hover hover:text-on-surface'
                )}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-s4 border-t border-border">
          <Button variant="ghost" className="w-full justify-start text-error hover:bg-error/10 hover:text-error" onClick={handleLogout} leftIcon={<LogOut className="w-5 h-5" />}>
            Logout
          </Button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
        <header className="h-16 bg-surface border-b border-border flex items-center px-s4 shrink-0 gap-4">
          <button 
            className="md:hidden p-2 -ml-2 text-on-surface-muted hover:bg-surface-hover hover:text-primary rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm font-medium">{user?.email}</span>
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm overflow-hidden border border-border">
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                user?.email?.[0].toUpperCase()
              )}
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-s4 lg:p-s5">
          <div className="max-w-max-width mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};
