import React from 'react';
import { 
  LayoutDashboard, 
  Map, 
  UserCheck, 
  Users, 
  LogOut, 
  ExternalLink,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Role, BAZNAS_PORTAL_URL } from '../data/baznasData';

export type NavItemKey = 'dashboard' | 'webgis' | 'detail-mustahik' | 'user-management';

interface SidebarProps {
  currentTab: NavItemKey;
  onSelectTab: (tab: NavItemKey) => void;
  userRole: Role;
  onLogout: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  userRole,
  onLogout,
  isOpenMobile,
  onCloseMobile,
}) => {
  // Navigation config based on Role
  const navItems: { key: NavItemKey; label: string; icon: React.ReactNode; roles: Role[] }[] = [
    {
      key: 'dashboard',
      label: 'Dashboard Penyaluran',
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
      roles: ['Admin', 'Petugas', 'Pimpinan'],
    },
    {
      key: 'webgis',
      label: 'WebGIS Mustahik',
      icon: <Map className="w-4 h-4 shrink-0" />,
      roles: ['Admin', 'Petugas', 'Pimpinan'],
    },
    {
      key: 'detail-mustahik',
      label: 'Detail Mustahik',
      icon: <UserCheck className="w-4 h-4 shrink-0" />,
      roles: ['Admin', 'Petugas', 'Pimpinan'],
    },
    {
      key: 'user-management',
      label: 'Kelola Pengguna',
      icon: <Users className="w-4 h-4 shrink-0" />,
      roles: ['Admin'],
    },
  ];

  const filteredNavItems = navItems.filter((item) => item.roles.includes(userRole));

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-emerald-950 text-slate-100 flex flex-col border-r border-emerald-900 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-emerald-900/80 bg-emerald-950/60 flex items-center gap-3">
          {/* Logo Badge */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-emerald-950 font-bold shadow-md shrink-0">
            <span className="font-display font-black text-base tracking-tighter">BZ</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-wide text-white uppercase">BAZNAS</span>
              <span className="text-[10px] bg-amber-400/20 text-amber-300 font-semibold px-1.5 py-0.2 rounded border border-amber-400/30">EPD</span>
            </div>
            <p className="text-xs text-emerald-300/80 font-medium">Kota Bontang</p>
          </div>
        </div>

        {/* User Role Card inside sidebar */}
        <div className="px-4 py-3 mx-4 my-4 rounded-xl bg-emerald-900/50 border border-emerald-800/60 text-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-emerald-300/80 text-[11px]">Hak Akses Aktif:</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-emerald-950 uppercase tracking-wider">
              {userRole}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300 text-[11px] mt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {userRole === 'Admin'
                ? 'Akses Penuh Seluruh Modul'
                : userRole === 'Petugas'
                ? 'Akses Operasional Lapangan'
                : 'Akses Ringkasan Eksekutif'}
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-semibold text-emerald-400/70 uppercase tracking-wider">
            Menu Utama
          </div>
          {filteredNavItems.map((item) => {
            const isActive = currentTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  onSelectTab(item.key);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-800 text-white shadow-sm border border-emerald-700/60 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-emerald-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-amber-300' : 'text-emerald-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5 text-amber-300" />}
              </button>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-emerald-900/80 bg-emerald-950/40 space-y-1">
          <a
            href={BAZNAS_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2 text-xs text-emerald-300/90 hover:text-white hover:bg-emerald-900/50 rounded-lg transition-colors cursor-pointer group"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              <span>Portal Berita BAZNAS</span>
            </span>
            <span className="text-[10px] text-emerald-400/60">Tab baru</span>
          </a>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-red-300 hover:text-red-100 hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-red-400" />
            <span>Keluar dari Sistem</span>
          </button>
        </div>
      </aside>
    </>
  );
};
