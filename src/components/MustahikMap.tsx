import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Mustahik, KELURAHAN_DATA } from '../data/baznasData';
import { MapPin, Navigation, Eye } from 'lucide-react';

interface MustahikMapProps {
  mustahikList: Mustahik[];
  selectedMustahikId: string | null;
  onSelectMustahik: (mustahik: Mustahik) => void;
  onViewDetail: (mustahikId: string) => void;
  showChoropleth?: boolean;
}

export const MustahikMap: React.FC<MustahikMapProps> = ({
  mustahikList,
  selectedMustahikId,
  onSelectMustahik,
  onViewDetail,
  showChoropleth = true,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const choroplethLayerRef = useRef<L.LayerGroup | null>(null);

  // Bontang City center coordinates
  const BONTANG_CENTER: [number, number] = [0.133, 117.485];
  const BONTANG_ZOOM = 13;

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Create Leaflet Map
    const map = L.map(mapContainerRef.current, {
      center: BONTANG_CENTER,
      zoom: BONTANG_ZOOM,
      zoomControl: false, // We'll add custom positioned zoom control
      scrollWheelZoom: true,
    });

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | BAZNAS Kota Bontang',
    }).addTo(map);

    // Zoom control at bottom-right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Create Layer groups
    const markersLayer = L.layerGroup().addTo(map);
    const choroplethLayer = L.layerGroup().addTo(map);

    markersLayerRef.current = markersLayer;
    choroplethLayerRef.current = choroplethLayer;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Render Choropleth Circles / Areas for the 15 Kelurahan
  useEffect(() => {
    const map = mapInstanceRef.current;
    const choroplethLayer = choroplethLayerRef.current;
    if (!map || !choroplethLayer) return;

    choroplethLayer.clearLayers();

    if (showChoropleth) {
      KELURAHAN_DATA.forEach((kel) => {
        let fillColor = '#059669'; // Green (Rendah)
        let strokeColor = '#047857';

        if (kel.cluster === 'Klaster 1 (Tinggi)') {
          fillColor = '#dc2626'; // Red
          strokeColor = '#b91c1c';
        } else if (kel.cluster === 'Klaster 2 (Sedang)') {
          fillColor = '#d97706'; // Amber / Gold
          strokeColor = '#b45309';
        }

        const circle = L.circle([kel.lat, kel.lng], {
          color: strokeColor,
          fillColor: fillColor,
          fillOpacity: 0.16,
          radius: 950,
          weight: 1.5,
          dashArray: '4, 4',
        });

        circle.bindTooltip(
          `<div class="text-xs p-1">
            <span class="font-semibold text-slate-800">${kel.name}</span><br/>
            <span class="text-slate-500">${kel.kecamatan}</span><br/>
            <span class="text-amber-700 font-medium">${kel.cluster}</span>
          </div>`,
          { sticky: true, opacity: 0.95 }
        );

        choroplethLayer.addLayer(circle);
      });
    }
  }, [showChoropleth]);

  // Render Mustahik Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    mustahikList.forEach((mustahik) => {
      const isSelected = mustahik.id === selectedMustahikId;

      // Custom icon using HTML
      const markerHtml = `
        <div class="relative group cursor-pointer">
          <div class="w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 transform hover:scale-110 ${
            isSelected
              ? 'bg-amber-600 ring-4 ring-amber-300 text-white scale-125'
              : mustahik.asnafUtama === 'Fakir'
              ? 'bg-emerald-800 text-amber-300 ring-2 ring-white'
              : 'bg-emerald-700 text-white ring-2 ring-white'
          }">
            <span class="text-[11px] font-bold">${mustahik.inisial}</span>
          </div>
          <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-1 bg-black/30 rounded-full blur-[1px]"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-mustahik-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      });

      const marker = L.marker([mustahik.lat, mustahik.lng], { icon: customIcon });


      // Expose reliable global click handler for Leaflet popup buttons
      (window as unknown as { __openMustahikDetail?: (id: string) => void }).__openMustahikDetail = (id: string) => {
        onViewDetail(id);
      };

      const hasPhoto = mustahik.fotoRumah.length > 0;
      const photoThumb = hasPhoto ? mustahik.fotoRumah[0].url : '';

      // Custom Popup HTML with reliable inline onclick
      const popupContent = `
        <div class="p-3.5 min-w-[260px] max-w-[290px] text-slate-800 font-sans">
          ${
            hasPhoto
              ? `<div class="mb-2.5 rounded-lg overflow-hidden border border-slate-200 aspect-16/9 bg-slate-100">
                  <img src="${photoThumb}" alt="Foto Rumah" class="w-full h-full object-cover" />
                 </div>`
              : `<div class="mb-2.5 py-2 px-3 rounded-lg bg-amber-50 border border-amber-200 text-center text-[10px] text-amber-800 font-medium">
                  Foto survei belum tersedia
                 </div>`
          }

          <div class="flex items-start justify-between gap-2 border-b border-slate-100 pb-2 mb-2">
            <div>
              <h4 class="font-bold text-sm text-slate-900 leading-tight">${mustahik.nama}</h4>
              <p class="text-xs text-emerald-800 font-semibold font-mono">${mustahik.nrm}</p>
            </div>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded ${
              mustahik.asnafUtama === 'Fakir'
                ? 'bg-red-50 text-red-700 border border-red-200'
                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }">
              Asnaf ${mustahik.asnafUtama}
            </span>
          </div>

          <div class="space-y-1 text-xs text-slate-600 mb-3">
            <div class="flex items-center justify-between">
              <span class="text-slate-400 text-[11px]">Wilayah:</span>
              <span class="font-medium text-slate-800">${mustahik.kelurahan}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-slate-400 text-[11px]">Dinding:</span>
              <span class="text-slate-700 truncate max-w-[150px]">${mustahik.kondisiRumah.jenisDinding}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-slate-400 text-[11px]">Program:</span>
              <span class="font-medium text-amber-700">${mustahik.programUtama}</span>
            </div>
          </div>

          <button
            type="button"
            onclick="window.__openMustahikDetail('${mustahik.id}')"
            style="background-color: #064e3b; color: white; width: 100%; padding: 8px 12px; border-radius: 8px; font-weight: 600; font-size: 12px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;"
          >
            Buka Detail & Foto Rumah &rarr;
          </button>
        </div>
      `;

      marker.bindPopup(popupContent);

      marker.on('click', () => {
        onSelectMustahik(mustahik);
      });

      markersLayer.addLayer(marker);

      // If selected, center map
      if (isSelected) {
        marker.openPopup();
        map.panTo([mustahik.lat, mustahik.lng], { animate: true });
      }
    });
  }, [mustahikList, selectedMustahikId, onSelectMustahik, onViewDetail]);

  const handleResetView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(BONTANG_CENTER, BONTANG_ZOOM, { animate: true });
    }
  };

  const selectedMustahik = mustahikList.find((m) => m.id === selectedMustahikId);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
      {/* Map Element */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[480px]" />

      {/* Floating Controls: Reset to Bontang */}
      <div className="absolute top-4 left-4 z-[500] flex items-center gap-2">
        <button
          onClick={handleResetView}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-sm text-slate-700 hover:text-emerald-800 hover:bg-white text-xs font-medium rounded-lg shadow-md border border-slate-200 transition-all cursor-pointer"
          title="Fokuskan kembali ke Kota Bontang"
        >
          <Navigation className="w-3.5 h-3.5 text-emerald-700" />
          <span>Pusat Bontang</span>
        </button>

        <div className="px-2.5 py-1 bg-emerald-900/90 text-white text-[11px] font-medium rounded-lg shadow-md backdrop-blur-sm flex items-center gap-1.5">
          <MapPin className="w-3 h-3 text-amber-400" />
          <span>{mustahikList.length} Lokasi Terplot</span>
        </div>
      </div>

      {/* FLOATING QUICK INSPECTOR CARD (When a Mustahik is selected) */}
      {selectedMustahik && (
        <div className="absolute top-4 right-4 z-[500] max-w-xs w-full bg-white/98 backdrop-blur-md rounded-xl p-3.5 shadow-xl border border-emerald-700/30 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">
                Mustahik Terpilih
              </span>
              <h4 className="font-bold text-sm text-slate-900">{selectedMustahik.nama}</h4>
              <p className="text-xs text-emerald-700 font-mono font-medium">{selectedMustahik.nrm}</p>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
              {selectedMustahik.asnafUtama}
            </span>
          </div>

          {/* Thumbnail preview */}
          {selectedMustahik.fotoRumah.length > 0 ? (
            <div className="relative mb-2.5 rounded-lg overflow-hidden border border-slate-200 aspect-16/9 bg-slate-100">
              <img
                src={selectedMustahik.fotoRumah[0].url}
                alt={selectedMustahik.fotoRumah[0].title}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/70 text-white text-[9px] rounded font-medium">
                {selectedMustahik.fotoRumah.length} Foto
              </span>
            </div>
          ) : (
            <div className="mb-2.5 p-2 rounded-lg bg-slate-50 border border-dashed border-slate-200 text-center text-[10px] text-slate-500">
              Foto belum tersedia
            </div>
          )}

          <div className="space-y-1 text-xs text-slate-600 mb-3 bg-slate-50 p-2 rounded-lg">
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">Wilayah:</span>
              <span className="font-medium text-slate-800">{selectedMustahik.kelurahan}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-slate-400">Dinding:</span>
              <span className="text-slate-800 truncate max-w-[130px]">{selectedMustahik.kondisiRumah.jenisDinding}</span>
            </div>
          </div>

          <button
            onClick={() => onViewDetail(selectedMustahik.id)}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-amber-300" />
            <span>Buka Detail & Foto Rumah Lengkap</span>
          </button>
        </div>
      )}

      {/* Map Legend */}
      <div className="absolute bottom-6 left-4 z-[500] bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-md border border-slate-200 text-xs text-slate-700 max-w-[260px]">
        <div className="font-semibold text-slate-900 text-[11px] mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
          <span>Legenda Sebaran & Klaster</span>
          <span className="text-[10px] text-slate-400">Scientific Method</span>
        </div>
        
        <div className="space-y-1.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-800 border-2 border-white ring-1 ring-emerald-800 inline-block"></span>
            <span>Mustahik Asnaf Fakir (Prioritas)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 border-2 border-white ring-1 ring-emerald-600 inline-block"></span>
            <span>Mustahik Asnaf Miskin</span>
          </div>
          <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
            <span className="w-3.5 h-3.5 rounded border border-red-500 bg-red-500/30 inline-block"></span>
            <span>Klaster 1: Kerentanan Tinggi</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded border border-amber-500 bg-amber-500/30 inline-block"></span>
            <span>Klaster 2: Kerentanan Sedang</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded border border-emerald-500 bg-emerald-500/30 inline-block"></span>
            <span>Klaster 3: Kerentanan Rendah</span>
          </div>
        </div>

        <p className="mt-2 text-[9.5px] text-slate-400 italic leading-tight">
          Peta ubin OpenStreetMap. Warna wilayah merupakan simulasi pengelompokan ilmiah BAZNAS Kota Bontang.
        </p>
      </div>
    </div>
  );
};
