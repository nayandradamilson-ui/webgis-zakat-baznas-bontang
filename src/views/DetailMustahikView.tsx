import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  CreditCard, 
  ShieldAlert, 
  Home, 
  Image as ImageIcon, 
  CheckCircle2, 
  Clock, 
  X, 
  Maximize2,
  FileCheck2,
  AlertTriangle,
  Lock,
  UserCheck
} from 'lucide-react';
import { 
  MUSTAHIK_DATA, 
  SIO_LAP_701_DATA, 
  SIO_LAP_702_DATA, 
  getDeduplicatedTransactions,
  Mustahik, 
  HousePhoto,
  Role 
} from '../data/baznasData';

interface DetailMustahikViewProps {
  mustahikId: string;
  userRole: Role;
  onBackToWebGis: () => void;
  onSelectAnotherMustahik: (id: string) => void;
}

export const DetailMustahikView: React.FC<DetailMustahikViewProps> = ({
  mustahikId,
  userRole,
  onBackToWebGis,
  onSelectAnotherMustahik,
}) => {
  const [activePhoto, setActivePhoto] = useState<HousePhoto | null>(null);

  const mustahik: Mustahik | undefined = MUSTAHIK_DATA.find((m) => m.id === mustahikId) || MUSTAHIK_DATA[0];

  // Combine SIO-LAP 701 and 702 transactions for this mustahik with deduplication
  const allMustahikTransactions = [...SIO_LAP_701_DATA, ...SIO_LAP_702_DATA].filter(
    (tx) => tx.mustahikId === mustahik.id
  );

  const deduplicatedHistory = getDeduplicatedTransactions(allMustahikTransactions);

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const isSensitiveRoleAllowed = userRole === 'Admin' || userRole === 'Petugas';

  return (
    <div className="space-y-6">
      {/* Mustahik Quick Horizontal Switcher */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-bold text-slate-800 flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-emerald-800" />
            <span>Pilih Mustahik Sampel UAT (10 Penerima Manfaat):</span>
          </span>
          <span className="text-[11px] text-slate-500 font-mono">
            {mustahik.nama} ({mustahik.nrm})
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {MUSTAHIK_DATA.map((m) => {
            const isCurrent = m.id === mustahik.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectAnotherMustahik(m.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-all shrink-0 cursor-pointer border ${
                  isCurrent
                    ? 'bg-emerald-900 text-white border-emerald-950 font-semibold shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isCurrent ? 'bg-amber-400 text-emerald-950' : 'bg-slate-200 text-slate-700'
                }`}>
                  {m.inisial}
                </span>
                <span className="whitespace-nowrap">{m.nama}</span>
                {m.fotoRumah.length > 0 && (
                  <span className={`text-[9px] px-1 rounded ${isCurrent ? 'bg-emerald-800 text-emerald-200' : 'bg-emerald-100 text-emerald-800'}`}>
                    {m.fotoRumah.length} Foto
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Navigation Back to WebGIS */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToWebGis}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 transition-colors cursor-pointer w-fit bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke WebGIS Peta Mustahik</span>
        </button>
      </div>

      {/* Mustahik Header Profile Card */}
      <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-900 text-amber-300 flex items-center justify-center font-bold text-xl shadow-md shrink-0">
              {mustahik.inisial}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold text-slate-900">{mustahik.nama}</h1>
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {mustahik.statusVerifikasi}
                </span>
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                  Asnaf {mustahik.asnafUtama}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500 mt-1.5">
                <span className="font-mono text-emerald-800 font-medium">{mustahik.nrm}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{mustahik.kelurahan}, Kec. {mustahik.kecamatan}</span>
                </span>
                <span>·</span>
                <span>Program Utama: <strong className="text-slate-700">{mustahik.programUtama}</strong></span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-right shrink-0">
            <span className="text-[11px] text-slate-500 block">Total Serapan Zakat UAT:</span>
            <span className="text-lg font-bold text-emerald-900 font-mono tabular-nums">
              {formatRupiah(deduplicatedHistory.reduce((acc, c) => acc + c.nominal, 0))}
            </span>
          </div>
        </div>

        {/* Sensitive Information Section (RBAC Access Gate) */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-slate-500" />
              <span>Identitas & Privasi Kependudukan</span>
            </h3>

            {isSensitiveRoleAllowed ? (
              <span className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-medium flex items-center gap-1">
                <FileCheck2 className="w-3 h-3" />
                <span>Akses Identitas Terbuka ({userRole})</span>
              </span>
            ) : (
              <span className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-medium flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>Data Disamarkan (Peran: Pimpinan)</span>
              </span>
            )}
          </div>

          {!isSensitiveRoleAllowed && (
            <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200/60 text-xs text-amber-800 mb-4 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Kebijakan Perlindungan Privasi BAZNAS:</strong> Sebagai akun Pimpinan, NIK, nomor telepon, dan alamat spesifik disamarkan untuk memenuhi prinsip kerahasiaan data mustahik. Akses detail operasional diberikan kepada Admin dan Petugas Lapangan.
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {/* NIK */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[11px]">Nomor Induk Kependudukan (NIK)</span>
              <span className="font-mono font-semibold text-slate-800 text-sm mt-0.5 block">
                {isSensitiveRoleAllowed ? mustahik.nikAsli : mustahik.nikDisamarkan}
              </span>
              <span className="text-[10px] text-slate-400 mt-1 block">
                {isSensitiveRoleAllowed ? 'Data tiruan untuk verifikasi lapangan' : 'Disamarkan demi privasi'}
              </span>
            </div>

            {/* Nomor Telepon */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[11px]">Nomor Telepon / Kontak</span>
              <span className="font-mono font-semibold text-slate-800 text-sm mt-0.5 block">
                {isSensitiveRoleAllowed ? mustahik.teleponAsli : mustahik.teleponDisamarkan}
              </span>
              <span className="text-[10px] text-slate-400 mt-1 block">
                {isSensitiveRoleAllowed ? 'Nomor kontak tiruan survei' : 'Disamarkan demi privasi'}
              </span>
            </div>

            {/* Alamat Lengkap */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[11px]">Alamat Domisili</span>
              <span className="font-semibold text-slate-800 text-xs mt-0.5 block leading-relaxed">
                {isSensitiveRoleAllowed ? mustahik.alamatLengkap : mustahik.alamatDisamarkan}
              </span>
              <span className="text-[10px] text-slate-400 mt-1 block">
                {isSensitiveRoleAllowed ? 'RT dan nomor rumah lengkap' : 'Nomor rumah & RT disamarkan'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* House Condition & Photo Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* House Condition Assessment (7 cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Home className="w-4 h-4 text-emerald-800" />
            <h3 className="font-bold text-sm text-slate-900">Hasil Asesmen Fisik & Kondisi Rumah</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide block">Status Kepemilikan</span>
              <span className="font-semibold text-slate-800">{mustahik.kondisiRumah.statusKepemilikan}</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide block">Konstruksi Dinding</span>
              <span className="font-semibold text-slate-800">{mustahik.kondisiRumah.jenisDinding}</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide block">Material Lantai</span>
              <span className="font-semibold text-slate-800">{mustahik.kondisiRumah.jenisLantai}</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide block">Kondisi Atap</span>
              <span className="font-semibold text-slate-800">{mustahik.kondisiRumah.jenisAtap}</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide block">Fasilitas Sanitasi (MCK)</span>
              <span className="font-semibold text-slate-800">{mustahik.kondisiRumah.sanitasi}</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase tracking-wide block">Akses Air Bersih</span>
              <span className="font-semibold text-slate-800">{mustahik.kondisiRumah.sumberAir}</span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
            <span className="text-[11px] font-semibold text-slate-700 block mb-1">
              Catatan Faktual Petugas Lapangan:
            </span>
            <p className="text-slate-600 leading-relaxed italic">
              "{mustahik.kondisiRumah.catatanSurvei}"
            </p>
          </div>
        </div>

        {/* Photo Gallery with Featured View & Zoom Modal (5 cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-emerald-800" />
                <h3 className="font-bold text-sm text-slate-900">Dokumentasi Survei Rumah</h3>
              </div>
              <span className="text-[11px] text-slate-500 font-mono">
                {mustahik.fotoRumah.length} Foto Tersedia
              </span>
            </div>

            {/* Check if photos exist or show "Foto belum tersedia" */}
            {mustahik.fotoRumah.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-lg border border-dashed border-slate-300">
                <ImageIcon className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <h4 className="font-bold text-xs text-slate-700">Foto belum tersedia</h4>
                <p className="text-[11px] text-slate-500 mt-1 max-w-[200px] mx-auto leading-relaxed">
                  Dokumentasi survei lapangan untuk mustahik ini sedang dijadwalkan oleh petugas verifikator lapangan.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Featured Main Photo */}
                <div
                  onClick={() => setActivePhoto(mustahik.fotoRumah[0])}
                  className="group relative rounded-xl overflow-hidden border border-slate-200 aspect-16/10 bg-slate-100 cursor-pointer shadow-sm hover:border-emerald-700 transition-all"
                >
                  <img
                    src={mustahik.fotoRumah[0].url}
                    alt={mustahik.fotoRumah[0].title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-3 text-white">
                    <div className="self-end px-2 py-1 bg-black/60 backdrop-blur-xs rounded-md text-[10px] font-semibold flex items-center gap-1.5">
                      <Maximize2 className="w-3 h-3 text-amber-300" />
                      <span>Klik untuk Zoom Foto</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs">{mustahik.fotoRumah[0].title}</h4>
                      <p className="text-[11px] text-slate-200 line-clamp-1">{mustahik.fotoRumah[0].description}</p>
                    </div>
                  </div>
                </div>

                {/* Additional Thumbnails Grid */}
                {mustahik.fotoRumah.length > 1 && (
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
                      Foto Bagian Lainnya:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {mustahik.fotoRumah.slice(1).map((photo) => (
                        <div
                          key={photo.id}
                          onClick={() => setActivePhoto(photo)}
                          className="group relative rounded-lg overflow-hidden border border-slate-200 aspect-4/3 bg-slate-100 cursor-pointer shadow-2xs hover:border-emerald-700 transition-all"
                        >
                          <img
                            src={photo.url}
                            alt={photo.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                            <Maximize2 className="w-4 h-4 drop-shadow" />
                          </div>
                          <div className="absolute bottom-0 inset-x-0 p-1 bg-gradient-to-t from-black/80 to-transparent text-white text-[10px] truncate">
                            {photo.title}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <p className="text-[11px] text-slate-400 italic">
                  Foto hasil verifikasi faktual tim survei BAZNAS Kota Bontang di lapangan.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Koordinat GPS:</span>
            <span className="font-mono">{mustahik.lat.toFixed(4)}° N, {mustahik.lng.toFixed(4)}° E</span>
          </div>
        </div>
      </div>

      {/* SIO-LAP Combined & Deduplicated History Table */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900">
              Riwayat Penyaluran Zakat (Gabungan 701/SIO-LAP & 702/SIO-LAP)
            </h3>
            <p className="text-xs text-slate-500">
              Laporan terintegrasi dengan validasi deduplikasi transaksi otomatis
            </p>
          </div>
          <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md font-medium">
            {deduplicatedHistory.length} Transaksi Terverifikasi
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] border-y border-slate-200">
              <tr>
                <th className="py-2.5 px-3 font-semibold">Tanggal</th>
                <th className="py-2.5 px-3 font-semibold">Program</th>
                <th className="py-2.5 px-3 font-semibold">Asnaf</th>
                <th className="py-2.5 px-3 font-semibold">Sumber Laporan</th>
                <th className="py-2.5 px-3 font-semibold">Deskripsi Bantuan</th>
                <th className="py-2.5 px-3 font-semibold text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {deduplicatedHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3 font-mono text-slate-700 whitespace-nowrap">
                    {item.tanggal}
                  </td>
                  <td className="py-3 px-3 font-semibold text-emerald-900">
                    {item.program}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                      {item.asnaf}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-mono text-xs bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded font-medium">
                      {item.sumberGabungan || item.sumberLaporan}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 max-w-xs truncate">
                    {item.deskripsiBantuan}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-900 tabular-nums">
                    {formatRupiah(item.nominal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
          <span>* Transaksi yang terdaftar pada kedua laporan digabung dan dihitung satu kali sesuai aturan akuntansi BAZNAS.</span>
          <span className="font-mono font-medium text-slate-600">Ref: {mustahik.nrm}</span>
        </div>
      </div>

      {/* PHOTO ZOOM MODAL */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[999] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-slate-900">{activePhoto.title}</h4>
                <p className="text-xs text-slate-500">{mustahik.nama} · {mustahik.kelurahan}</p>
              </div>
              <button
                onClick={() => setActivePhoto(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
                aria-label="Tutup pratinjau"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-900 flex items-center justify-center max-h-[500px] overflow-hidden">
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                className="max-h-[500px] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-4 bg-slate-50 text-xs text-slate-700 border-t border-slate-200">
              <span className="font-semibold text-slate-900 block mb-0.5">Keterangan Verifikasi Fisik:</span>
              <p className="leading-relaxed">{activePhoto.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
