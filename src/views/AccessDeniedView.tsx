import React from 'react';
import { ShieldAlert, ArrowLeft, Home } from 'lucide-react';
import { Role } from '../data/baznasData';

interface AccessDeniedViewProps {
  currentRole: Role;
  requiredRole: string;
  onGoBackDashboard: () => void;
}

export const AccessDeniedView: React.FC<AccessDeniedViewProps> = ({
  currentRole,
  requiredRole,
  onGoBackDashboard,
}) => {
  return (
    <div className="min-h-[500px] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4 border border-red-100">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Akses Ditolak
        </h2>

        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          Akun Anda memiliki wewenang sebagai <strong className="text-slate-800 font-semibold">{currentRole}</strong>. Halaman ini diproteksi dan hanya dapat diakses oleh pengguna dengan hak akses <strong className="text-slate-800 font-semibold">{requiredRole}</strong>.
        </p>

        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100 text-[11px] text-slate-600 text-left">
          <span className="font-semibold text-slate-700 block mb-1">Batasan Berdasarkan Peran:</span>
          <ul className="list-disc list-inside space-y-0.5 text-slate-500">
            <li><strong>Admin:</strong> Akses penuh seluruh modul dan kelola pengguna</li>
            <li><strong>Petugas:</strong> Dashboard, WebGIS, dan Detail Mustahik</li>
            <li><strong>Pimpinan:</strong> Dashboard dan WebGIS (identitas NIK disamarkan)</li>
          </ul>
        </div>

        <button
          onClick={onGoBackDashboard}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer shadow-xs"
        >
          <Home className="w-4 h-4" />
          <span>Kembali ke Dashboard Utama</span>
        </button>
      </div>
    </div>
  );
};
