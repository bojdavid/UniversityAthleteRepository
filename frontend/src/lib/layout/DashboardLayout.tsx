import * as React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { 
  LogOut, 
  LayoutDashboard, 
  Users, 
  Settings, 
  ClipboardList, 
  ShieldCheck, 
  Menu, 
  X, 
  Compass, 
  Bell, 
  Trophy,
  UserCheck,
  Shield,
} from 'lucide-react';
import { cn } from '../utils/cn';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  badge?: string;
}

export const DashboardLayout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isCaptain = Boolean(user?.isCaptain);
  const role = user?.role;

  // Main primary role navigation items
  const getMainNavItems = (): NavItem[] => {
    const items: NavItem[] = [
      { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> }
    ];

    if (role === 'sports_admin') {
      items.push(
        { name: 'User Management', path: '/dashboard/users', icon: <Users className="w-4 h-4" /> },
        { name: 'Sports Management', path: '/dashboard/sports', icon: <Trophy className="w-4 h-4" /> },
        { name: 'Competitions & Honors', path: '/dashboard/competitions', icon: <Trophy className="w-4 h-4" /> },
        { name: 'Audit & Review', path: '/dashboard/audit', icon: <ShieldCheck className="w-4 h-4" /> }
      );
    } else if (role === 'coach') {
      items.push(
        { name: 'My Roster', path: '/dashboard/roster', icon: <Users className="w-4 h-4" /> },
        { name: 'Competitions & Honors', path: '/dashboard/competitions', icon: <Trophy className="w-4 h-4" /> },
        { name: 'Registrations', path: '/dashboard/registrations', icon: <UserCheck className="w-4 h-4" /> },
        { name: 'Forms', path: '/dashboard/forms', icon: <ClipboardList className="w-4 h-4" /> },
        { name: 'Edit Profile', path: '/dashboard/profile/coach/edit', icon: <Settings className="w-4 h-4" /> }
      );
    } else if (role === 'athlete') {
      // If athlete is NOT a captain, Competitions & Honors is in main nav
      if (!isCaptain) {
        items.push(
          { name: 'Competitions & Honors', path: '/dashboard/competitions', icon: <Trophy className="w-4 h-4" /> }
        );
      }
      items.push(
        { name: 'My Forms', path: '/dashboard/forms', icon: <ClipboardList className="w-4 h-4" /> },
        { name: 'Sports & Teammates', path: '/dashboard/members', icon: <Users className="w-4 h-4" /> },
        { name: 'Edit Profile', path: '/dashboard/profile/athlete/edit', icon: <Settings className="w-4 h-4" /> }
      );
    }

    return items;
  };

  // Coach-inherited functions for Athletes who are appointed as Team Captains
  const getCaptainCoachNavItems = (): NavItem[] => {
    if (role !== 'athlete' || !isCaptain) return [];

    return [
      { 
        name: 'Squad Roster', 
        path: '/dashboard/roster', 
        icon: <Users className="w-4 h-4" />,
        badge: 'Roster'
      },
      { 
        name: 'Review Queue & Honors', 
        path: '/dashboard/competitions', 
        icon: <Trophy className="w-4 h-4" />,
        badge: 'Review'
      },
      { 
        name: 'Squad Registrations', 
        path: '/dashboard/registrations', 
        icon: <UserCheck className="w-4 h-4" />,
        badge: 'Forms'
      },
    ];
  };

  const roleFormatted = isCaptain 
    ? 'Team Captain' 
    : (user?.role ? user.role.replace('_', ' ') : 'User');

  const mainNavItems = getMainNavItems();
  const captainCoachItems = getCaptainCoachNavItems();

  const renderNavLink = (item: NavItem) => {
    const isActive = item.path === '/dashboard' 
      ? location.pathname === '/dashboard' 
      : location.pathname === item.path || location.pathname.startsWith(item.path + '/');

    return (
      <Link
        key={item.path + item.name}
        to={item.path}
        onClick={() => setIsMobileMenuOpen(false)}
        className={cn(
          'flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all relative group',
          isActive
            ? 'bg-[#002147] text-white shadow-xs'
            : 'text-slate-600 hover:bg-slate-100/80 hover:text-[#002147]'
        )}
      >
        <div className="flex items-center gap-3">
          {isActive && (
            <span className="absolute left-0 top-2 bottom-2 w-1 bg-[#FFD700] rounded-r-full" />
          )}
          <span className={cn(isActive ? 'text-[#FFD700]' : 'text-slate-400 group-hover:text-[#002147]')}>
            {item.icon}
          </span>
          <span>{item.name}</span>
        </div>
        {item.badge && (
          <span className={cn(
            "text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full",
            isActive 
              ? "bg-[#FFD700] text-[#002147]" 
              : "bg-slate-100 text-slate-500 group-hover:bg-[#E4F1FF] group-hover:text-[#002147]"
          )}>
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden relative font-sans">
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity backdrop-blur-xs" 
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Navigation Rail */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 h-full flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 shadow-xs",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-[#002147] flex items-center justify-center text-white shadow-xs group-hover:bg-[#001733] transition-colors">
              <span className="font-extrabold text-sm tracking-wider text-[#FFD700]">UI</span>
            </div>
            <div>
              <h1 className="text-[15px] font-extrabold text-[#002147] tracking-tight leading-tight">Athlete Repository</h1>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">University of Ibadan</p>
            </div>
          </Link>
          <button 
            className="md:hidden p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 pb-2 pt-1">
              Main Navigation
            </div>
            <nav className="space-y-1">
              {mainNavItems.map(renderNavLink)}
            </nav>
          </div>

          {/* Captaincy & Coach Delegated Functions */}
          {captainCoachItems.length > 0 && (
            <div className="pt-2">
              <div className="h-px bg-slate-100 mb-3" />
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#002147] uppercase tracking-wider px-3 pb-2">
                <Shield className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
                <span>Coach Delegations</span>
              </div>
              <nav className="space-y-1">
                {captainCoachItems.map(renderNavLink)}
              </nav>
            </div>
          )}

          {/* Public Portal Section */}
          <div className="pt-2">
            <div className="h-px bg-slate-100 mb-3" />
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 pb-2">
              Public Portal
            </div>
            <Link
              to="/directory"
              className="flex items-center gap-3 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-[#E4F1FF] hover:text-[#002147] transition-colors"
            >
              <Compass className="w-4 h-4 text-slate-400" />
              <span>Public Directory</span>
            </Link>
          </div>
        </div>

        {/* User Card & Logout */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div className={cn(
              "w-8 h-8 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-xs overflow-hidden border shrink-0",
              isCaptain ? "border-[#FFD700] ring-1 ring-[#FFD700]/50" : "border-slate-200"
            )}>
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                user?.email?.[0].toUpperCase() || 'U'
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-800 truncate">{user?.email}</p>
              {isCaptain ? (
                <span className="inline-flex items-center gap-1 text-[9px] font-extrabold text-[#002147] bg-[#FFD700]/25 px-1.5 py-0.2 rounded border border-[#FFD700]/40 uppercase tracking-wider">
                  <Shield className="w-2.5 h-2.5 text-[#002147]" />
                  Team Captain
                </span>
              ) : (
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate">{roleFormatted}</p>
              )}
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0 shadow-xs z-10">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sports Management System</span>
              <h2 className="text-sm font-bold text-[#002147]">University of Ibadan Athletics</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/directory"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-[#E4F1FF] hover:text-[#002147] transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Browse Directory</span>
            </Link>

            <button 
              aria-label="Notifications"
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FFD700] rounded-full ring-2 ring-white" />
            </button>

            <div className="h-6 w-px bg-slate-200" />

            <div className="flex items-center gap-2.5 pl-1">
              <div className={cn(
                "w-8 h-8 rounded-full bg-[#002147] text-white flex items-center justify-center font-bold text-xs overflow-hidden border shadow-xs",
                isCaptain ? "border-[#FFD700] ring-1 ring-[#FFD700]/50" : "border-slate-200"
              )}>
                {user?.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  user?.email?.[0].toUpperCase() || 'U'
                )}
              </div>
              <div className="hidden lg:block text-left">
                <span className="block text-xs font-semibold text-slate-800 leading-tight truncate max-w-[140px]">{user?.email}</span>
                {isCaptain ? (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-[#002147] text-[#FFD700] border border-[#FFD700]/30 uppercase tracking-wider">
                    <Shield className="w-2.5 h-2.5 text-[#FFD700]" />
                    Team Captain
                  </span>
                ) : (
                  <span className="inline-block px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#E4F1FF] text-[#002147] uppercase tracking-wider">
                    {roleFormatted}
                  </span>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};
