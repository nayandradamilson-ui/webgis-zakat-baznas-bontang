import React from 'react';
import { 
  Menu, 
  Bell, 
  ExternalLink, 
  ChevronRight,
  Shield,
  LogOut
} from 'lucide-react';
import { Role, BAZNAS_PORTAL_URL } from '../data/baznasData';
import { NavItemKey } from './Sidebar';

interface HeaderProps {
  currentTab: NavItemKey;
  userRole: Role;
  userName: string;
  onOpenMobileMenu: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  userRole,
  userName,
  onOpenMobileMenu,
  onLogout,
}) => {
  const getTabLabel = (key: NavItemKey) => {
    switch (key) {
      case 'dashboard':
        return 'Dashboard Penyaluran';
      case 'webgis':
        return 'WebGIS Mustahik';
      case 'detail-mustahik':
        return 'Detail Mustahik & Rumah';
      case 'user-management':
        return 'Kelola Pengguna';
      default:
        return 'Sistem';
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shadow-xs">
      {/* Left: Mobile Menu Button & Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 text-slate-600 hover:text-emerald-800 hover:bg-slate-100 rounded-lg cursor-pointer"
          aria-label="Buka navigasi samping"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb Trail */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 font-medium" aria-label="Breadcrumb">
          <span className="text-slate-400">BAZNAS Bontang</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-slate-800 font-semibold">{getTabLabel(currentTab)}</span>
        </nav>
      </div>

      {/* Right: Portal Link, Notifications, User Profile & Role */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* External News Link */}
        <a
          href={BAZNAS_PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-1.5 text-xs text-emerald-800 hover:text-emerald-950 font-medium px-2.5 py-1.5 rounded-md hover:bg-emerald-50 transition-colors cursor-pointer"
        >
          <span>Berita BAZNAS</span>
          <ExternalLink className="w-3 h-3 text-amber-600" />
        </a>

        {/* Notifications Icon (Simulated) */}
        <div className="relative">
          <button
            className="p-2 text-slate-500 hover:text-emerald-800 hover:bg-slate-100 rounded-full cursor-pointer relative"
            title="Pemberitahuan Sistem UAT"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white"></span>
          </button>
        </div>

        <div className="h-5 w-px bg-slate-200 hidden sm:block"></div>

        {/* User Profile Pill */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-emerald-800 text-amber-300 flex items-center justify-center font-bold text-xs shadow-xs">
            {userName.charAt(0)}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[140px]">
              {userName}
            </div>
            <div className="flex items-center gap-1 text-[10px] text-slate-500">
              <Shield className="w-2.5 h-2.5 text-emerald-600" />
              <span>{userRole}</span>
            </div>
          </div>
        </div>

        {/* Logout Quick Button */}
        <button
          onClick={onLogout}
          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
          title="Keluar"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
