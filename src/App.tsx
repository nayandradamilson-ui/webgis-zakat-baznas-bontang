import React, { useState } from 'react';
import { 
  Role, 
  UserAccount, 
  INITIAL_USER_ACCOUNTS, 
  MUSTAHIK_DATA 
} from './data/baznasData';
import { Sidebar, NavItemKey } from './components/Sidebar';
import { Header } from './components/Header';
import { ToastContainer, ToastMessage } from './components/Toast';
import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { WebGisView } from './views/WebGisView';
import { DetailMustahikView } from './views/DetailMustahikView';
import { UserManagementView } from './views/UserManagementView';
import { AccessDeniedView } from './views/AccessDeniedView';
import { Shield, Sparkles } from 'lucide-react';

export default function App() {
  // Session & Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    username: string;
    role: Role;
  }>({
    name: 'M. Ridwan Syahputra, S.Kom (Admin)',
    username: 'admin',
    role: 'Admin',
  });

  // Navigation State
  const [currentTab, setCurrentTab] = useState<NavItemKey>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Active Mustahik selected for detail view
  const [selectedMustahikId, setSelectedMustahikId] = useState<string>('mst-01');
  const [webGisKelurahanFilter, setWebGisKelurahanFilter] = useState<string | undefined>(undefined);

  // User Accounts State (for Admin CRUD)
  const [userAccounts, setUserAccounts] = useState<UserAccount[]>(INITIAL_USER_ACCOUNTS);

  // Toast Notifications State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error' | 'info', title: string, message: string) => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random()}`,
      type,
      title,
      message,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Login Handler
  const handleLoginSuccess = (user: { name: string; username: string; role: Role }) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setCurrentTab('dashboard');
    addToast(
      'success',
      'Selamat Datang di EPD BAZNAS',
      `Berhasil masuk sebagai ${user.name} dengan hak akses ${user.role}.`
    );
  };

  // Logout Handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentTab('dashboard');
    setIsMobileMenuOpen(false);
    addToast('info', 'Sesi Berakhir', 'Anda telah keluar dari sistem EPD BAZNAS Kota Bontang.');
  };

  // User Management Actions
  const handleAddUser = (newUserData: Omit<UserAccount, 'id' | 'createdAt'>) => {
    const newUser: UserAccount = {
      ...newUserData,
      id: `usr-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUserAccounts((prev) => [newUser, ...prev]);
  };

  const handleToggleUserStatus = (userId: string) => {
    setUserAccounts((prev) =>
      prev.map((u) => {
        if (u.id === userId && u.username !== 'admin') {
          const nextStatus = u.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
          addToast(
            'info',
            'Status Akun Diperbarui',
            `Akun @${u.username} sekarang berstatus ${nextStatus}.`
          );
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
  };

  const handleDeleteUser = (userId: string) => {
    const target = userAccounts.find((u) => u.id === userId);
    if (!target || target.username === 'admin') return;

    setUserAccounts((prev) => prev.filter((u) => u.id !== userId));
    addToast(
      'info',
      'Akun Dihapus',
      `Akun pengguna @${target.username} (${target.fullName}) telah dihapus dari sistem.`
    );
  };

  // Quick Role Simulator Switcher (for prototype testing)
  const handleQuickSwitchRole = (newRole: Role) => {
    const nameMap: Record<Role, { name: string; username: string }> = {
      Admin: { name: 'M. Ridwan Syahputra, S.Kom (Admin)', username: 'admin' },
      Petugas: { name: 'Fahrurrazi Pratama, S.Sos (Petugas)', username: 'petugas' },
      Pimpinan: { name: 'Drs. H. Ahmad Fauzi, M.Si (Pimpinan)', username: 'pimpinan' },
    };
    const cred = nameMap[newRole];
    setCurrentUser({
      name: cred.name,
      username: cred.username,
      role: newRole,
    });
    addToast(
      'info',
      'Simulasi Peran Diubah',
      `Wewenang sistem berganti menjadi [${newRole}]. Akses data dan menu disesuaikan.`
    );
  };

  // Render view depending on activeTab and RBAC rules
  const renderMainContent = () => {
    // Check permission rules:
    // User management is strictly ADMIN only
    if (currentTab === 'user-management' && currentUser.role !== 'Admin') {
      return (
        <AccessDeniedView
          currentRole={currentUser.role}
          requiredRole="Admin"
          onGoBackDashboard={() => setCurrentTab('dashboard')}
        />
      );
    }

    switch (currentTab) {
      case 'dashboard':
        return (
          <DashboardView
            onNavigateToWebGis={(kelurahan) => {
              setWebGisKelurahanFilter(kelurahan);
              setCurrentTab('webgis');
            }}
            onNavigateToDetailMustahik={(mustahikId) => {
              setSelectedMustahikId(mustahikId);
              setCurrentTab('detail-mustahik');
            }}
          />
        );

      case 'webgis':
        return (
          <WebGisView
            initialKelurahanFilter={webGisKelurahanFilter}
            onViewDetail={(mustahikId) => {
              setSelectedMustahikId(mustahikId);
              setCurrentTab('detail-mustahik');
            }}
          />
        );

      case 'detail-mustahik':
        return (
          <DetailMustahikView
            mustahikId={selectedMustahikId}
            userRole={currentUser.role}
            onBackToWebGis={() => setCurrentTab('webgis')}
            onSelectAnotherMustahik={(id) => setSelectedMustahikId(id)}
          />
        );

      case 'user-management':
        return (
          <UserManagementView
            users={userAccounts}
            onAddUser={handleAddUser}
            onToggleStatus={handleToggleUserStatus}
            onDeleteUser={handleDeleteUser}
            showSuccessToast={(title, msg) => addToast('success', title, msg)}
          />
        );

      default:
        return (
          <DashboardView
            onNavigateToWebGis={() => setCurrentTab('webgis')}
          />
        );
    }
  };

  // If not logged in, show Login Screen
  if (!isLoggedIn) {
    return (
      <>
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
        <LoginView onLoginSuccess={handleLoginSuccess} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        userRole={currentUser.role}
        onLogout={handleLogout}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
        {/* Header */}
        <Header
          currentTab={currentTab}
          userRole={currentUser.role}
          userName={currentUser.name}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onLogout={handleLogout}
        />

        {/* Prototype Evaluation Banner (Quick Role Switcher) */}
        <div className="bg-emerald-900 text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 shadow-xs border-b border-emerald-950">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span className="font-semibold text-amber-300">Simulator RBAC Prototype:</span>
            <span className="text-slate-200 hidden sm:inline">Uji hak akses peran dengan satu klik:</span>
          </div>

          <div className="flex items-center gap-1.5">
            {(['Admin', 'Petugas', 'Pimpinan'] as Role[]).map((r) => {
              const isActive = currentUser.role === r;
              return (
                <button
                  key={r}
                  onClick={() => handleQuickSwitchRole(r)}
                  className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-emerald-950 shadow-xs'
                      : 'bg-emerald-950/70 hover:bg-emerald-950 text-slate-200 border border-emerald-800'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Viewport Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderMainContent()}
        </main>

        {/* Quiet Footer */}
        <footer className="py-4 px-6 border-t border-slate-200 text-center text-xs text-slate-500">
          <span>&copy; 2026 Badan Amil Zakat Nasional (BAZNAS) Kota Bontang · Sistem Elektronik Penyaluran & Distribusi (EPD) WebGIS</span>
        </footer>
      </div>
    </div>
  );
}
