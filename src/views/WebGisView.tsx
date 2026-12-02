import React, { useState, useMemo } from 'react';
import { 
  Search, 
  RotateCcw, 
  MapPin, 
  Eye, 
  ChevronRight, 
  AlertCircle,
  SlidersHorizontal
} from 'lucide-react';
import { 
  MUSTAHIK_DATA, 
  Mustahik,
  KELURAHAN_DATA,
  KECAMATAN_LIST,
  PROGRAM_LIST,
  ASNAF_LIST,
  AVAILABLE_YEARS
} from '../data/baznasData';
import { MustahikMap } from '../components/MustahikMap';

interface WebGisViewProps {
  onViewDetail: (mustahikId: string) => void;
  initialKelurahanFilter?: string;
}

export const WebGisView: React.FC<WebGisViewProps> = ({ 
  onViewDetail,
  initialKelurahanFilter 
}) => {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  
  // 5 Filters state
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedKecamatan, setSelectedKecamatan] = useState<string>('Semua');
  const [selectedKelurahan, setSelectedKelurahan] = useState<string>(initialKelurahanFilter || 'Semua');
  const [selectedProgram, setSelectedProgram] = useState<string>('Semua');
  const [selectedAsnaf, setSelectedAsnaf] = useState<string>('Semua');

  // Selected Mustahik on Map
  const [selectedMustahikId, setSelectedMustahikId] = useState<string | null>(null);

  // Dynamic Kelurahan list based on Kecamatan
  const availableKelurahans = useMemo(() => {
    if (selectedKecamatan === 'Semua') return KELURAHAN_DATA;
    return KELURAHAN_DATA.filter((k) => k.kecamatan === selectedKecamatan);
  }, [selectedKecamatan]);

  // Reset Filters
  const handleReset = () => {
    setSearchQuery('');
    setSelectedYear(2026);
    setSelectedKecamatan('Semua');
    setSelectedKelurahan('Semua');
    setSelectedProgram('Semua');
    setSelectedAsnaf('Semua');
    setSelectedMustahikId(null);
  };

  // Filtered Mustahik List
  const filteredMustahikList = useMemo(() => {
    return MUSTAHIK_DATA.filter((m) => {
      // Year filter
      if (!m.tahunPenyaluran.includes(selectedYear)) return false;

      // Kecamatan filter
      if (selectedKecamatan !== 'Semua' && m.kecamatan !== selectedKecamatan) return false;

      // Kelurahan filter
      if (selectedKelurahan !== 'Semua' && m.kelurahan !== selectedKelurahan) return false;

      // Program filter
      if (selectedProgram !== 'Semua' && m.programUtama !== selectedProgram) return false;

      // Asnaf filter
      if (selectedAsnaf !== 'Semua' && m.asnafUtama !== selectedAsnaf) return false;

      // Search Query filter (Nama or NRM)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchName = m.nama.toLowerCase().includes(query);
        const matchNrm = m.nrm.toLowerCase().includes(query);
        if (!matchName && !matchNrm) return false;
      }

      return true;
    });
  }, [searchQuery, selectedYear, selectedKecamatan, selectedKelurahan, selectedProgram, selectedAsnaf]);

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            WebGIS Persebaran Mustahik
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Peta interaktif persebaran lokasi tempat tinggal penerima manfaat zakat Kota Bontang
          </p>
        </div>
        <div className="text-xs text-slate-500 font-mono">
          Menampilkan <strong className="text-emerald-800">{filteredMustahikList.length}</strong> mustahik
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-3">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan nama mustahik atau Nomor Registrasi Mustahik (NRM)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:bg-white text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Pencarian</span>
          </button>
        </div>

        {/* 5 Filter Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-1 border-t border-slate-100">
          {/* 1. Filter Tahun */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Tahun
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full py-1.5 px-2 text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-700 text-slate-800"
            >
              {AVAILABLE_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y} {y === 2026 ? '(Sampel UAT)' : '(Nihil)'}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Filter Kecamatan */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Kecamatan
            </label>
            <select
              value={selectedKecamatan}
              onChange={(e) => {
                setSelectedKecamatan(e.target.value);
                setSelectedKelurahan('Semua');
              }}
              className="w-full py-1.5 px-2 text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Kecamatan</option>
              {KECAMATAN_LIST.map((kec) => (
                <option key={kec} value={kec}>
                  {kec}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Filter Kelurahan */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Kelurahan
            </label>
            <select
              value={selectedKelurahan}
              onChange={(e) => setSelectedKelurahan(e.target.value)}
              className="w-full py-1.5 px-2 text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Kelurahan</option>
              {availableKelurahans.map((kel) => (
                <option key={kel.id} value={kel.name}>
                  {kel.name}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Filter Program */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Program
            </label>
            <select
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="w-full py-1.5 px-2 text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Program</option>
              {PROGRAM_LIST.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* 5. Filter Asnaf */}
          <div>
            <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Asnaf
            </label>
            <select
              value={selectedAsnaf}
              onChange={(e) => setSelectedAsnaf(e.target.value)}
              className="w-full py-1.5 px-2 text-xs bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-700 text-slate-800"
            >
              <option value="Semua">Semua Asnaf</option>
              {ASNAF_LIST.map((a) => (
                <option key={a} value={a}>
                  Asnaf {a}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid: Results List (Side) + Leaflet Interactive Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[600px]">
        {/* Results List Column (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col h-full overflow-hidden">
          <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800">
              Daftar Hasil ({filteredMustahikList.length})
            </span>
            <span className="text-[11px] text-slate-500">Klik untuk sorot peta</span>
          </div>

          {/* List or Empty State */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {filteredMustahikList.length === 0 ? (
              <div className="p-8 text-center flex flex-col items-center justify-center h-full">
                <AlertCircle className="w-8 h-8 text-slate-400 mb-2" />
                <h4 className="font-semibold text-sm text-slate-700">Data tidak ditemukan</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-[220px]">
                  Tidak ada mustahik yang cocok dengan kriteria pencarian atau filter yang dipilih.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-3 px-3 py-1.5 text-xs text-emerald-800 font-semibold bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors cursor-pointer"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              filteredMustahikList.map((mustahik) => {
                const isSelected = mustahik.id === selectedMustahikId;
                return (
                  <div
                    key={mustahik.id}
                    onClick={() => setSelectedMustahikId(mustahik.id)}
                    className={`p-3 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-emerald-700 bg-emerald-50/70 shadow-xs ring-1 ring-emerald-600'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {mustahik.inisial}
                        </div>
                        <div>
                          <h4 className="font-semibold text-xs text-slate-900 leading-tight">
                            {mustahik.nama}
                          </h4>
                          <span className="text-[10px] text-slate-500 font-mono">
                            {mustahik.nrm}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded font-medium bg-slate-100 text-slate-700 border border-slate-200">
                        {mustahik.asnafUtama}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100">
                      {mustahik.fotoRumah.length > 0 ? (
                        <div className="w-12 h-10 rounded overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                          <img
                            src={mustahik.fotoRumah[0].url}
                            alt="Rumah"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-10 rounded bg-slate-100 border border-dashed border-slate-200 flex items-center justify-center text-[9px] text-slate-400 shrink-0 text-center leading-tight">
                          Tanpa Foto
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 truncate">
                          <MapPin className="w-3 h-3 shrink-0 text-emerald-600" />
                          <span className="truncate font-medium text-slate-700">{mustahik.kelurahan}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 block truncate">
                          {mustahik.kondisiRumah.jenisDinding}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewDetail(mustahik.id);
                      }}
                      className="mt-2 w-full flex items-center justify-center gap-1.5 py-1.5 px-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-md text-[11px] font-semibold transition-colors cursor-pointer shadow-xs"
                    >
                      <Eye className="w-3 h-3 text-amber-300" />
                      <span>Lihat Detail & Foto Rumah</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Leaflet Map Column (8 cols) */}
        <div className="lg:col-span-8 h-full">
          <MustahikMap
            mustahikList={filteredMustahikList}
            selectedMustahikId={selectedMustahikId}
            onSelectMustahik={(m) => setSelectedMustahikId(m.id)}
            onViewDetail={onViewDetail}
          />
        </div>
      </div>
    </div>
  );
};
