import React, { useState } from 'react';
import { Shield, ExternalLink, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import { Role, BAZNAS_PORTAL_URL } from '../data/baznasData';

interface LoginViewProps {
  onLoginSuccess: (user: { name: string; username: string; role: Role }) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [selectedRole, setSelectedRole] = useState<Role>('Admin');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation: Username or password must not be empty
    if (!username.trim() && !password.trim()) {
      setErrorMessage('Username dan Password wajib diisi.');
      return;
    }
    if (!username.trim()) {
      setErrorMessage('Username tidak boleh kosong.');
      return;
    }
    if (!password.trim()) {
      setErrorMessage('Password tidak boleh kosong.');
      return;
    }

    // Role-based display name mapping
    const nameMap: Record<Role, string> = {
      Admin: 'M. Ridwan Syahputra, S.Kom (Admin)',
      Petugas: 'Fahrurrazi Pratama, S.Sos (Petugas)',
      Pimpinan: 'Drs. H. Ahmad Fauzi, M.Si (Pimpinan)',
    };

    onLoginSuccess({
      name: nameMap[selectedRole] || username,
      username: username.trim(),
      role: selectedRole,
    });
  };

  const handleQuickRole = (role: Role) => {
    setSelectedRole(role);
    if (role === 'Admin') {
      setUsername('admin');
      setPassword('admin123');
    } else if (role === 'Petugas') {
      setUsername('petugas');
      setPassword('petugas123');
    } else if (role === 'Pimpinan') {
      setUsername('pimpinan');
      setPassword('pimpinan123');
    }
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-100">
      {/* Left Panel: BAZNAS Brand & Identity */}
      <div className="w-full md:w-5/12 bg-emerald-950 text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
        {/* Subtle decorative background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20"></div>

        {/* Top Brand Lockup */}
        <div className="relative z-10">
          <div className="flex items-center gap-3.5 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-emerald-950 font-black text-xl shadow-lg shadow-amber-500/20">
              BZ
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block">BAZNAS</span>
              <span className="text-xs text-amber-300 font-medium tracking-wider uppercase">Kota Bontang</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/80 border border-emerald-800 text-amber-300 text-xs font-medium mb-6">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Sistem EPD WebGIS & Dashboard 2026</span>
          </div>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
            Penyaluran Zakat Tepat Sasaran, Akuntabel, dan Berkelanjutan
          </h1>

          <p className="text-slate-300 text-sm leading-relaxed max-w-md">
            Platform geospasial dan analitik terpadu untuk pengawasan distribusi zakat, pemetaan sebaran rumah mustahik di 15 kelurahan, dan perumusan kebijakan pengentasan kemiskinan berbasis data ilmiah.
          </p>
        </div>

        {/* Bottom Highlights & Footer Info */}
        <div className="relative z-10 pt-8 border-t border-emerald-900/80 mt-8 space-y-3">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-emerald-900/50 p-2.5 rounded-lg border border-emerald-800/40">
              <span className="text-lg font-bold text-amber-400 font-mono">3</span>
              <p className="text-[10px] text-slate-300">Kecamatan</p>
            </div>
            <div className="bg-emerald-900/50 p-2.5 rounded-lg border border-emerald-800/40">
              <span className="text-lg font-bold text-amber-400 font-mono">15</span>
              <p className="text-[10px] text-slate-300">Kelurahan</p>
            </div>
            <div className="bg-emerald-900/50 p-2.5 rounded-lg border border-emerald-800/40">
              <span className="text-lg font-bold text-amber-400 font-mono">UAT</span>
              <p className="text-[10px] text-slate-300">Juli 2026</p>
            </div>
          </div>

          <p className="text-[11px] text-emerald-400/80 text-center">
            Badan Amil Zakat Nasional (BAZNAS) Kota Bontang, Kalimantan Timur
          </p>
        </div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="w-full md:w-7/12 flex items-center justify-center p-6 md:p-12 lg:p-16">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Masuk ke Portal EPD</h2>
            <p className="text-xs text-slate-500 mt-1">
              Silakan masukkan kredensial akun dan pilih peran simulasi untuk melanjutkan.
            </p>
          </div>

          {/* Error Message Box */}
          {errorMessage && (
            <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="username">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full pl-9 pr-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full pl-9 pr-3 py-2 text-xs text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Role Selector for Prototype Simulation */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pilihan Role (Simulasi Hak Akses)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Admin', 'Petugas', 'Pimpinan'] as Role[]).map((role) => {
                  const isSelected = selectedRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleQuickRole(role)}
                      className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-900 text-white border-emerald-950 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>

              {/* Mandatory Role Simulation Note */}
              <p className="mt-2 text-[11px] text-amber-800 bg-amber-50 p-2 rounded-md border border-amber-200/60 leading-relaxed">
                <span className="font-semibold">Catatan:</span> Pilihan role hanya untuk simulasi prototype. Pada sistem nyata, role harus diverifikasi berdasarkan akun pengguna.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-emerald-900 hover:bg-emerald-950 text-white font-semibold text-xs rounded-lg shadow-sm transition-colors cursor-pointer mt-2"
            >
              Masuk ke sistem
            </button>
          </form>

          {/* Quick preset credentials helper */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <span className="text-[11px] text-slate-400 block mb-2 font-medium">
              Simulasi Uji Cepat Penguji:
            </span>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => handleQuickRole('Admin')}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer"
              >
                Role: Admin (Akses Penuh)
              </button>
              <button
                type="button"
                onClick={() => handleQuickRole('Petugas')}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer"
              >
                Role: Petugas (Survei)
              </button>
              <button
                type="button"
                onClick={() => handleQuickRole('Pimpinan')}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer"
              >
                Role: Pimpinan (Masking)
              </button>
            </div>
          </div>

          {/* External News Link */}
          <div className="mt-6 text-center">
            <a
              href={BAZNAS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-emerald-800 hover:text-emerald-950 font-medium hover:underline cursor-pointer"
            >
              <span>Kunjungi berita BAZNAS Kota Bontang</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
