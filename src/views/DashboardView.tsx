import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Coins, 
  MapPin, 
  FileText, 
  RotateCcw, 
  AlertCircle,
  TrendingUp,
  Layers,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { 
  MUSTAHIK_DATA, 
  SIO_LAP_701_DATA, 
  SIO_LAP_702_DATA,
  getDeduplicatedTransactions,
  KELURAHAN_DATA,
  KECAMATAN_LIST,
  PROGRAM_LIST,
  ASNAF_LIST,
  AVAILABLE_YEARS
} from '../data/baznasData';

interface DashboardViewProps {
  onNavigateToWebGis: (kelurahanFilter?: string) => void;
  onNavigateToDetailMustahik?: (mustahikId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ 
  onNavigateToWebGis,
  onNavigateToDetailMustahik,
}) => {
  // Filters State
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedKecamatan, setSelectedKecamatan] = useState<string>('Semua');
  const [selectedKelurahan, setSelectedKelurahan] = useState<string>('Semua');
  const [selectedProgram, setSelectedProgram] = useState<string>('Semua');
  const [selectedAsnaf, setSelectedAsnaf] = useState<string>('Semua');

  // Filtered Kelurahan options depending on selected Kecamatan
  const availableKelurahanList = useMemo(() => {
    if (selectedKecamatan === 'Semua') {
      return KELURAHAN_DATA;
    }
    return KELURAHAN_DATA.filter((k) => k.kecamatan === selectedKecamatan);
  }, [selectedKecamatan]);

  // Reset Filters Handler
  const handleResetFilters = () => {
    setSelectedYear(2026);
    setSelectedKecamatan('Semua');
    setSelectedKelurahan('Semua');
    setSelectedProgram('Semua');
    setSelectedAsnaf('Semua');
  };

  // Check if year has data (2026 is the UAT sample year)
  const isYearEmpty = selectedYear !== 2026;

  // Filtered Transactions and Mustahik
  const filteredData = useMemo(() => {
    if (isYearEmpty) {
      return {
        mustahikList: [],
        transactions: [],
        totalNominal: 0,
        sampleRowsCount: 0,
      };
    }

    // Get combined deduplicated transactions for accurate nominals
    const allTransactions = [...SIO_LAP_701_DATA, ...SIO_LAP_702_DATA];
    const dedupedTransactions = getDeduplicatedTransactions(allTransactions);

    // Filter mustahik
    const filteredMustahik = MUSTAHIK_DATA.filter((m) => {
      if (!m.tahunPenyaluran.includes(selectedYear)) return false;
      if (selectedKecamatan !== 'Semua' && m.kecamatan !== selectedKecamatan) return false;
      if (selectedKelurahan !== 'Semua' && m.kelurahan !== selectedKelurahan) return false;
      if (selectedProgram !== 'Semua' && m.programUtama !== selectedProgram) return false;
      if (selectedAsnaf !== 'Semua' && m.asnafUtama !== selectedAsnaf) return false;
      return true;
    });

    const activeMustahikIds = new Set(filteredMustahik.map((m) => m.id));

    // Filter deduplicated transactions based on matching mustahiks
    const matchingTransactions = dedupedTransactions.filter((tx) => {
      if (!activeMustahikIds.has(tx.mustahikId)) return false;
      if (selectedProgram !== 'Semua' && tx.program !== selectedProgram) return false;
      if (selectedAsnaf !== 'Semua' && tx.asnaf !== selectedAsnaf) return false;
      return true;
    });

    const totalNominal = matchingTransactions.reduce((acc, curr) => acc + curr.nominal, 0);

    // Total sample rows: count from 701 + 702 raw sample lines
    const raw701Count = SIO_LAP_701_DATA.filter((tx) => activeMustahikIds.has(tx.mustahikId)).length;
    const raw702Count = SIO_LAP_702_DATA.filter((tx) => activeMustahikIds.has(tx.mustahikId)).length;

    return {
      mustahikList: filteredMustahik,
      transactions: matchingTransactions,
      totalNominal,
      sampleRowsCount: raw701Count + raw702Count,
    };
  }, [selectedYear, selectedKecamatan, selectedKelurahan, selectedProgram, selectedAsnaf, isYearEmpty]);

  // Per Kelurahan statistics
  const kelurahanStats = useMemo(() => {
    if (isYearEmpty) return [];

    const statsMap: Record<string, { count: number; nominal: number; cluster: string }> = {};

    KELURAHAN_DATA.forEach((k) => {
      statsMap[k.name] = { count: 0, nominal: 0, cluster: k.cluster };
    });

    filteredData.mustahikList.forEach((m) => {
      if (statsMap[m.kelurahan]) {
        statsMap[m.kelurahan].count += 1;
      }
    });

    filteredData.transactions.forEach((tx) => {
      const mustahik = MUSTAHIK_DATA.find((m) => m.id === tx.mustahikId);
      if (mustahik && statsMap[mustahik.kelurahan]) {
        statsMap[mustahik.kelurahan].nominal += tx.nominal;
      }
    });

    return Object.entries(statsMap)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.count - a.count || b.nominal - a.nominal);
  }, [filteredData, isYearEmpty]);

  // Program Breakdown
  const programBreakdown = useMemo(() => {
    if (isYearEmpty) return [];
    const counts: Record<string, number> = {};
    PROGRAM_LIST.forEach((p) => {
      counts[p] = 0;
    });
    filteredData.transactions.forEach((tx) => {
      counts[tx.program] = (counts[tx.program] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [filteredData, isYearEmpty]);

  // Asnaf Breakdown
  const asnafBreakdown = useMemo(() => {
    if (isYearEmpty) return [];
    const counts: Record<string, { count: number; nominal: number }> = {};
    ASNAF_LIST.forEach((a) => {
      counts[a] = { count: 0, nominal: 0 };
    });
    filteredData.transactions.forEach((tx) => {
      if (counts[tx.asnaf]) {
        counts[tx.asnaf].count += 1;
        counts[tx.asnaf].nominal += tx.nominal;
      }
    });
    return Object.entries(counts).map(([name, val]) => ({ name, ...val }));
  }, [filteredData, isYearEmpty]);

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Scope Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Dashboard Penyaluran Zakat
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitoring penyaluran agregat, klaster kerentanan, dan indikator sampel UAT BAZNAS Kota Bontang
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
          <Calendar className="w-3.5 h-3.5 text-emerald-700" />
          <span>Periode Sampel UAT: 1–31 Juli 2026</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
        <div className="text-xs font-semibold text-slate-700 mb-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-emerald-700" />
            <span>Filter Data Penyaluran</span>
          </span>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Atur ulang filter</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {/* Tahun */}
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Tahun Anggaran</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 text-slate-800 font-medium"
            >
              {AVAILABLE_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr} {yr === 2026 ? '(Sampel UAT)' : '(Belum Ada Data)'}
                </option>
              ))}
            </select>
          </div>

          {/* Kecamatan */}
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Kecamatan</label>
            <select
              value={selectedKecamatan}
              onChange={(e) => {
                setSelectedKecamatan(e.target.value);
                setSelectedKelurahan('Semua');
              }}
              className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Kecamatan (3)</option>
              {KECAMATAN_LIST.map((kec) => (
                <option key={kec} value={kec}>
                  {kec}
                </option>
              ))}
            </select>
          </div>

          {/* Kelurahan */}
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Kelurahan</label>
            <select
              value={selectedKelurahan}
              onChange={(e) => setSelectedKelurahan(e.target.value)}
              className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Kelurahan ({availableKelurahanList.length})</option>
              {availableKelurahanList.map((kel) => (
                <option key={kel.id} value={kel.name}>
                  {kel.name}
                </option>
              ))}
            </select>
          </div>

          {/* Program */}
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Program Zakat</label>
            <select
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Program</option>
              {PROGRAM_LIST.map((prog) => (
                <option key={prog} value={prog}>
                  {prog}
                </option>
              ))}
            </select>
          </div>

          {/* Asnaf */}
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Asnaf Mustahik</label>
            <select
              value={selectedAsnaf}
              onChange={(e) => setSelectedAsnaf(e.target.value)}
              className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Asnaf</option>
              {ASNAF_LIST.map((asnaf) => (
                <option key={asnaf} value={asnaf}>
                  Asnaf {asnaf}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* EMPTY STATE CONDITION FOR UNRECORDED YEARS */}
      {isYearEmpty ? (
        <div className="p-12 bg-white rounded-xl border border-dashed border-slate-300 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto">
            <h3 className="text-base font-bold text-slate-900">
              Data Penyaluran Tahun {selectedYear} Belum Tersedia
            </h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Arsip data laporan penyaluran tahun {selectedYear} masih dalam proses digitalisasi sistem SIO-LAP. Silakan beralih ke Tahun 2026 untuk menguji sampel data UAT resmi BAZNAS Kota Bontang.
            </p>
          </div>
          <button
            onClick={() => setSelectedYear(2026)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Kembali ke Tahun 2026 (Sampel UAT)</span>
          </button>
        </div>
      ) : (
        <>
          {/* 4 KPI Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Total Penerima Manfaat */}
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start justify-between">
              <div>
                <span className="text-xs text-slate-500 font-medium block">Total Penerima Manfaat</span>
                <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums block mt-1">
                  {filteredData.mustahikList.length}
                </span>
                <span className="text-[11px] text-emerald-700 font-medium mt-1 inline-block">
                  Mustahik Terverifikasi Lapangan
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700">
                <Users className="w-5 h-5" />
              </div>
            </div>

            {/* Card 2: Total Penyaluran Zakat */}
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start justify-between">
              <div>
                <span className="text-xs text-slate-500 font-medium block">Total Penyaluran Zakat</span>
                <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums block mt-1 text-emerald-900">
                  {formatRupiah(filteredData.totalNominal)}
                </span>
                <span className="text-[11px] text-amber-700 font-medium mt-1 inline-block">
                  Alokasi Bersih Terdeduplikasi
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-50 text-amber-700">
                <Coins className="w-5 h-5" />
              </div>
            </div>

            {/* Card 3: Cakupan Wilayah */}
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start justify-between">
              <div>
                <span className="text-xs text-slate-500 font-medium block">Cakupan Wilayah Resmi</span>
                <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums block mt-1">
                  3 Kec · 15 Kel
                </span>
                <span className="text-[11px] text-slate-500 mt-1 inline-block">
                  Wilayah Administratif Kota Bontang
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-blue-50 text-blue-700">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            {/* Card 4: Jumlah Baris Sampel Laporan */}
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start justify-between">
              <div>
                <span className="text-xs text-slate-500 font-medium block">Jumlah Baris Sampel</span>
                <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums block mt-1">
                  14 <span className="text-xs font-normal text-slate-400">Baris</span>
                </span>
                <span className="text-[11px] text-slate-500 mt-1 inline-block">
                  Lap 701 (10) + Lap 702 (4)
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-purple-50 text-purple-700">
                <FileText className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Graphic: Penyaluran per Kelurahan */}
          <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h3 className="font-bold text-sm text-slate-900">Distribusi Penyaluran per Kelurahan</h3>
                <p className="text-xs text-slate-500">
                  Data penerima manfaat dan serapan dana zakat di 15 kelurahan Kota Bontang
                </p>
              </div>
              <button
                onClick={() => onNavigateToWebGis()}
                className="text-xs font-medium text-emerald-800 hover:text-emerald-950 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Buka di Peta WebGIS</span>
                <span>&rarr;</span>
              </button>
            </div>

            {/* Distribution Grid Bar */}
            <div className="space-y-3">
              {kelurahanStats.slice(0, 8).map((kel) => {
                const maxCount = Math.max(...kelurahanStats.map((k) => k.count), 1);
                const percent = Math.round((kel.count / maxCount) * 100);

                return (
                  <div key={kel.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-800">{kel.name}</span>
                        <span className="text-[10px] text-slate-400">({kel.cluster})</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono tabular-nums">
                        <span className="text-slate-600 font-medium">{kel.count} Mustahik</span>
                        <span className="text-emerald-800 font-semibold">{formatRupiah(kel.nominal)}</span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-emerald-700 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${kel.count > 0 ? Math.max(percent, 8) : 0}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Featured Mustahik & House Documentation Cards */}
          <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Sampel Penerima Manfaat & Foto Kondisi Rumah ({filteredData.mustahikList.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Verifikasi faktual kondisi fisik bangunan dan kelayakan mustahik di Kota Bontang
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                Sampel Lapangan UAT 2026
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredData.mustahikList.slice(0, 6).map((mst) => {
                const hasPhoto = mst.fotoRumah.length > 0;
                return (
                  <div
                    key={mst.id}
                    className="p-3 rounded-lg border border-slate-200 hover:border-emerald-700 bg-slate-50 hover:bg-white transition-all shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      {hasPhoto ? (
                        <div className="relative rounded-md overflow-hidden aspect-16/9 bg-slate-200 mb-2 border border-slate-200">
                          <img
                            src={mst.fotoRumah[0].url}
                            alt={mst.nama}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/70 text-white text-[9px] rounded font-medium">
                            {mst.fotoRumah.length} Foto
                          </span>
                        </div>
                      ) : (
                        <div className="rounded-md bg-slate-200/80 aspect-16/9 mb-2 flex items-center justify-center text-[10px] text-slate-500 border border-dashed border-slate-300">
                          Foto belum tersedia
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                          <h4 className="font-bold text-xs text-slate-900 leading-tight">{mst.nama}</h4>
                          <span className="font-mono text-[10px] text-emerald-800">{mst.nrm}</span>
                        </div>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                          {mst.asnafUtama}
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-600 space-y-0.5 mb-2">
                        <div className="truncate"><span className="text-slate-400">Wilayah:</span> {mst.kelurahan}</div>
                        <div className="truncate"><span className="text-slate-400">Dinding:</span> {mst.kondisiRumah.jenisDinding}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigateToDetailMustahik && onNavigateToDetailMustahik(mst.id)}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-md text-[11px] font-semibold transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Lihat Detail & Foto Rumah &rarr;</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two-Column Summaries: Program & Asnaf */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ringkasan per Program */}
            <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs">
              <h3 className="font-bold text-sm text-slate-900 mb-1">Ringkasan per Program Zakat</h3>
              <p className="text-xs text-slate-500 mb-4">
                Komposisi penyaluran berdasarkan 5 pilar program BAZNAS
              </p>

              <div className="space-y-3">
                {programBreakdown.map((prog) => (
                  <div
                    key={prog.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-slate-800 block">{prog.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {prog.name === 'Bontang Berkah'
                          ? 'Bantuan Makanan & Santunan Fakir Miskin'
                          : 'Pilar Pemberdayaan BAZNAS'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-800 font-mono tabular-nums text-sm">
                        {prog.count} Transaksi
                      </span>
                      <span className="block text-[10px] text-slate-400">
                        {prog.count > 0 ? 'Aktif dalam Sampel UAT' : 'Menunggu data sumber'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ringkasan per Asnaf */}
            <div className="p-5 bg-white rounded-xl border border-slate-200 shadow-xs">
              <h3 className="font-bold text-sm text-slate-900 mb-1">Ringkasan per Asnaf</h3>
              <p className="text-xs text-slate-500 mb-4">
                Distribusi sasaran mustahik sesuai syariat zakat
              </p>

              <div className="space-y-3">
                {asnafBreakdown.map((asnaf) => (
                  <div
                    key={asnaf.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-slate-800 block">Asnaf {asnaf.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {asnaf.count > 0 ? `${asnaf.count} penerima manfaat terdata` : 'Menunggu data sumber'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-amber-700 font-mono tabular-nums text-sm block">
                        {formatRupiah(asnaf.nominal)}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {asnaf.count} mustahik
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Choropleth Overview Banner */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-emerald-950 to-emerald-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[10px] font-semibold border border-amber-400/30">
                <span>Pengelompokan Wilayah Ilmiah (Scientific Method)</span>
              </div>
              <h4 className="text-base font-bold text-white">
                Analisis Klaster Prioritas Kemiskinan Kota Bontang
              </h4>
              <p className="text-xs text-slate-300 max-w-xl">
                Hasil klasterisasi berbasis metode ilmiah membagi 15 kelurahan ke dalam 3 tingkatan kerentanan (Tinggi, Sedang, Rendah) untuk memprioritaskan penyaluran zakat tahun anggaran 2026.
              </p>
            </div>
            <button
              onClick={() => onNavigateToWebGis()}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-xs rounded-lg shadow-sm transition-colors cursor-pointer shrink-0"
            >
              Lihat di Peta WebGIS
            </button>
          </div>
        </>
      )}
    </div>
  );
};
