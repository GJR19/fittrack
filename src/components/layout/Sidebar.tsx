import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Dumbbell,
  ClipboardList,
  Timer,
  History,
  BarChart3,
  User,
  LogOut,
  X,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { APP_NAV_ITEMS, AppNavItem } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const ICON_MAP: Record<AppNavItem['iconName'], React.ReactNode> = {
  overview: <LayoutGrid className="w-4 h-4" />,
  exercises: <Dumbbell className="w-4 h-4" />,
  plans: <ClipboardList className="w-4 h-4" />,
  track: <Timer className="w-4 h-4" />,
  history: <History className="w-4 h-4" />,
  analytics: <BarChart3 className="w-4 h-4" />,
  profile: <User className="w-4 h-4" />,
};

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen = false,
  onCloseMobile,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const initial = user?.fullName?.charAt(0)?.toUpperCase() || 'A';

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full bg-[#0C1018] border-r border-[#252B3B] w-[220px]">
      <div>
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#252B3B]">
          <Logo to="/" size="sm" />
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden text-[#A5AEC0] hover:text-white p-1"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <nav className="py-3 space-y-0.5">
          {APP_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors border-l-2 ${
                  isActive
                    ? 'bg-[#151C2C] text-white border-[#FF6B25]'
                    : 'text-[#A5AEC0] hover:text-white hover:bg-[#111726] border-transparent'
                }`
              }
            >
              <span className="shrink-0">{ICON_MAP[item.iconName]}</span>
              <span className="truncate">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-[#252B3B] p-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shrink-0">
            {initial}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">
              {user?.fullName || 'Athlete'}
            </p>
            <p className="font-mono text-[10px] text-[#6E7891] truncate">
              {user?.email || 'demo@fittrack.app'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5AEC0] hover:text-[#EF2929] transition-colors w-full py-1"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>LOGOUT</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block sticky top-0 h-screen shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
