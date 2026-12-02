/**
 * Data Resmi & Sampel UAT BAZNAS Kota Bontang
 * Periode Sampel UAT: 1–31 Juli 2026
 * 
 * Sesuai aturan:
 * - 3 Kecamatan & 15 Kelurahan resmi Kota Bontang
 * - Laporan 701/SIO-LAP: Bantuan Makanan (10 baris)
 * - Laporan 702/SIO-LAP: Asnaf Fakir (4 baris, total Rp5.402.000)
 * - NIK dan nomor telepon berupa data tiruan/disamarkan
 * - Bagian simulasi diberi label eksplisit "Data simulasi UI"
 */

export type Role = 'Admin' | 'Petugas' | 'Pimpinan';

export interface UserAccount {
  id: string;
  fullName: string;
  username: string;
  role: Role;
  status: 'Aktif' | 'Nonaktif';
  createdAt: string;
}

export interface Kelurahan {
  id: string;
  name: string;
  kecamatan: 'Bontang Utara' | 'Bontang Selatan' | 'Bontang Barat';
  cluster: 'Klaster 1 (Tinggi)' | 'Klaster 2 (Sedang)' | 'Klaster 3 (Rendah)'; // Scientific Method Cluster
  lat: number;
  lng: number;
}

export interface HouseCondition {
  statusKepemilikan: 'Menumpang' | 'Sewa / Kontrak' | 'Milik Sendiri (Tidak Bersertifikat)' | 'Milik Sendiri';
  jenisDinding: 'Kayu Lapuk / Papan Bekas' | 'Semi Permanen' | 'Papan / Seng' | 'Tembok Sederhana';
  jenisLantai: 'Tanah' | 'Papan Kayu Renggang' | 'Semen Kasar' | 'Keramik Sebagian';
  jenisAtap: 'Seng Karatan / Bocor' | 'Asbes Bekas' | 'Seng Gelombang' | 'Genteng';
  sanitasi: 'MCK Komunal / Luar' | 'Jamban Sederhana' | 'Pribadi Tidak Layak' | 'Pribadi Standar';
  sumberAir: 'Sumur Gali / Tadah Hujan' | 'PDAM Menumpang' | 'Air Isi Ulang';
  dayaListrik: '450 VA (Subsidi)' | 'Menumpang Tetangga' | 'Non-PLN';
  catatanSurvei: string;
}

export interface HousePhoto {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface SioLapTransaction {
  id: string;
  transactionRef: string; // Used for deduplication
  mustahikId: string;
  tanggal: string;
  program: 'Bontang Berkah' | 'Bontang Cerdas' | 'Bontang Sehat' | 'Bontang Peduli' | 'Bontang Makmur';
  asnaf: 'Fakir' | 'Miskin' | 'Gharimin' | 'Ibnu Sabil' | 'Mualaf' | 'Fisabilillah';
  sumberLaporan: '701/SIO-LAP' | '702/SIO-LAP';
  nominal: number;
  deskripsiBantuan: string;
  tahun: number;
}

export interface Mustahik {
  id: string;
  nrm: string; // Nomor Registrasi Mustahik
  nama: string;
  inisial: string;
  nikDisamarkan: string;
  nikAsli: string; // Mock data for Admin/Petugas only
  teleponDisamarkan: string;
  teleponAsli: string; // Mock data for Admin/Petugas only
  alamatLengkap: string;
  alamatDisamarkan: string;
  kelurahanId: string;
  kelurahan: string;
  kecamatan: 'Bontang Utara' | 'Bontang Selatan' | 'Bontang Barat';
  asnafUtama: 'Fakir' | 'Miskin' | 'Gharimin' | 'Ibnu Sabil' | 'Mualaf' | 'Fisabilillah';
  programUtama: 'Bontang Berkah' | 'Bontang Cerdas' | 'Bontang Sehat' | 'Bontang Peduli' | 'Bontang Makmur';
  lat: number;
  lng: number;
  kondisiRumah: HouseCondition;
  fotoRumah: HousePhoto[];
  statusVerifikasi: 'Terverifikasi' | 'Menunggu Verifikasi Lapangan';
  tahunPenyaluran: number[];
}

// 3 Kecamatan dan 15 Kelurahan resmi Kota Bontang
export const KECAMATAN_LIST: ('Bontang Utara' | 'Bontang Selatan' | 'Bontang Barat')[] = [
  'Bontang Utara',
  'Bontang Selatan',
  'Bontang Barat'
];

export const KELURAHAN_DATA: Kelurahan[] = [
  // Bontang Utara (6 Kelurahan)
  { id: 'bontang-baru', name: 'Bontang Baru', kecamatan: 'Bontang Utara', cluster: 'Klaster 2 (Sedang)', lat: 0.1345, lng: 117.4891 },
  { id: 'bontang-kuala', name: 'Bontang Kuala', kecamatan: 'Bontang Utara', cluster: 'Klaster 1 (Tinggi)', lat: 0.1368, lng: 117.5120 },
  { id: 'loktuan', name: 'Loktuan', kecamatan: 'Bontang Utara', cluster: 'Klaster 1 (Tinggi)', lat: 0.1652, lng: 117.4875 },
  { id: 'guntung', name: 'Guntung', kecamatan: 'Bontang Utara', cluster: 'Klaster 1 (Tinggi)', lat: 0.1805, lng: 117.4720 },
  { id: 'gunung-elai', name: 'Gunung Elai', kecamatan: 'Bontang Utara', cluster: 'Klaster 3 (Rendah)', lat: 0.1420, lng: 117.4760 },
  { id: 'api-api', name: 'Api-Api', kecamatan: 'Bontang Utara', cluster: 'Klaster 2 (Sedang)', lat: 0.1280, lng: 117.4830 },

  // Bontang Selatan (6 Kelurahan)
  { id: 'tanjung-laut', name: 'Tanjung Laut', kecamatan: 'Bontang Selatan', cluster: 'Klaster 1 (Tinggi)', lat: 0.1145, lng: 117.4810 },
  { id: 'tanjung-laut-indah', name: 'Tanjung Laut Indah', kecamatan: 'Bontang Selatan', cluster: 'Klaster 1 (Tinggi)', lat: 0.1120, lng: 117.4950 },
  { id: 'berbas-tengah', name: 'Berbas Tengah', kecamatan: 'Bontang Selatan', cluster: 'Klaster 1 (Tinggi)', lat: 0.1060, lng: 117.4860 },
  { id: 'berbas-pantai', name: 'Berbas Pantai', kecamatan: 'Bontang Selatan', cluster: 'Klaster 1 (Tinggi)', lat: 0.0980, lng: 117.4920 },
  { id: 'satimpo', name: 'Satimpo', kecamatan: 'Bontang Selatan', cluster: 'Klaster 3 (Rendah)', lat: 0.1190, lng: 117.4640 },
  { id: 'bontang-lestari', name: 'Bontang Lestari', kecamatan: 'Bontang Selatan', cluster: 'Klaster 2 (Sedang)', lat: 0.0610, lng: 117.4320 },

  // Bontang Barat (3 Kelurahan)
  { id: 'belimbing', name: 'Belimbing', kecamatan: 'Bontang Barat', cluster: 'Klaster 3 (Rendah)', lat: 0.1410, lng: 117.4520 },
  { id: 'kanaan', name: 'Kanaan', kecamatan: 'Bontang Barat', cluster: 'Klaster 2 (Sedang)', lat: 0.1265, lng: 117.4470 },
  { id: 'telihan', name: 'Telihan', kecamatan: 'Bontang Barat', cluster: 'Klaster 2 (Sedang)', lat: 0.1310, lng: 117.4380 },
];

export const PROGRAM_LIST = [
  'Bontang Berkah',
  'Bontang Cerdas',
  'Bontang Sehat',
  'Bontang Peduli',
  'Bontang Makmur'
] as const;

export const ASNAF_LIST = [
  'Fakir',
  'Miskin',
  'Gharimin',
  'Ibnu Sabil',
  'Mualaf',
  'Fisabilillah'
] as const;

export const AVAILABLE_YEARS = [2026, 2025, 2024];

/**
 * Laporan Resmi Sampel UAT BAZNAS Kota Bontang:
 * Periode: 1–31 Juli 2026
 * 
 * Laporan 701/SIO-LAP: Bantuan Makanan (10 baris)
 * Laporan 702/SIO-LAP: Asnaf Fakir (4 baris, total Rp5.402.000)
 * 
 * Catatan deduplikasi: 
 * Beberapa transaksi yang tercatat pada kedua laporan (misal bantuan sembako makanan bagi asnaf fakir)
 * dihubungkan dengan transactionRef yang sama agar riwayat gabungan dapat menghilangkan duplikasi.
 */
export const SIO_LAP_701_DATA: SioLapTransaction[] = [
  {
    id: 'tx-701-01',
    transactionRef: 'REF-2026-07-001',
    mustahikId: 'mst-01',
    tanggal: '2026-07-03',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '701/SIO-LAP',
    nominal: 1350000,
    deskripsiBantuan: 'Paket Sembako Pangan Bergizi & Beras Zakat',
    tahun: 2026
  },
  {
    id: 'tx-701-02',
    transactionRef: 'REF-2026-07-002',
    mustahikId: 'mst-02',
    tanggal: '2026-07-05',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '701/SIO-LAP',
    nominal: 1350000,
    deskripsiBantuan: 'Paket Sembako Pokok Makanan Lansia Sebatang Kara',
    tahun: 2026
  },
  {
    id: 'tx-701-03',
    transactionRef: 'REF-2026-07-003',
    mustahikId: 'mst-03',
    tanggal: '2026-07-08',
    program: 'Bontang Berkah',
    asnaf: 'Miskin',
    sumberLaporan: '701/SIO-LAP',
    nominal: 850000,
    deskripsiBantuan: 'Bantuan Logistik Dapur & Bahan Pokok Bulanan',
    tahun: 2026
  },
  {
    id: 'tx-701-04',
    transactionRef: 'REF-2026-07-004',
    mustahikId: 'mst-04',
    tanggal: '2026-07-10',
    program: 'Bontang Berkah',
    asnaf: 'Miskin',
    sumberLaporan: '701/SIO-LAP',
    nominal: 850000,
    deskripsiBantuan: 'Bantuan Bahan Makanan Keluarga Prasejahtera Pesisir',
    tahun: 2026
  },
  {
    id: 'tx-701-05',
    transactionRef: 'REF-2026-07-005',
    mustahikId: 'mst-05',
    tanggal: '2026-07-12',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '701/SIO-LAP',
    nominal: 1351000,
    deskripsiBantuan: 'Paket Makanan Tambahan Nutrisi Balita & Lansia',
    tahun: 2026
  },
  {
    id: 'tx-701-06',
    transactionRef: 'REF-2026-07-006',
    mustahikId: 'mst-06',
    tanggal: '2026-07-15',
    program: 'Bontang Berkah',
    asnaf: 'Miskin',
    sumberLaporan: '701/SIO-LAP',
    nominal: 850000,
    deskripsiBantuan: 'Bantuan Makanan Tanggap Darurat Buruh Rentan',
    tahun: 2026
  },
  {
    id: 'tx-701-07',
    transactionRef: 'REF-2026-07-007',
    mustahikId: 'mst-07',
    tanggal: '2026-07-18',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '701/SIO-LAP',
    nominal: 1351000,
    deskripsiBantuan: 'Bantuan Makanan Pokok Siap Saji Dhuafa Sakit Menahun',
    tahun: 2026
  },
  {
    id: 'tx-701-08',
    transactionRef: 'REF-2026-07-008',
    mustahikId: 'mst-08',
    tanggal: '2026-07-21',
    program: 'Bontang Berkah',
    asnaf: 'Miskin',
    sumberLaporan: '701/SIO-LAP',
    nominal: 850000,
    deskripsiBantuan: 'Paket Makanan Keluarga Kurang Mampu Nelayan Tradisional',
    tahun: 2026
  },
  {
    id: 'tx-701-09',
    transactionRef: 'REF-2026-07-009',
    mustahikId: 'mst-09',
    tanggal: '2026-07-25',
    program: 'Bontang Berkah',
    asnaf: 'Miskin',
    sumberLaporan: '701/SIO-LAP',
    nominal: 850000,
    deskripsiBantuan: 'Bantuan Beras dan Minyak Goreng Santri Dhuafa',
    tahun: 2026
  },
  {
    id: 'tx-701-10',
    transactionRef: 'REF-2026-07-010',
    mustahikId: 'mst-10',
    tanggal: '2026-07-28',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '701/SIO-LAP',
    nominal: 1350000,
    deskripsiBantuan: 'Paket Sembako Makanan Bulanan Fakir Jompo',
    tahun: 2026
  }
];

// Laporan 702/SIO-LAP: Asnaf Fakir, 4 baris, total tepat Rp5.402.000 (1.350.000 + 1.350.000 + 1.351.000 + 1.351.000 = Rp5.402.000)
export const SIO_LAP_702_DATA: SioLapTransaction[] = [
  {
    id: 'tx-702-01',
    transactionRef: 'REF-2026-07-001', // SAMA dengan tx-701-01 (transaksi bersama yang muncul di kedua laporan)
    mustahikId: 'mst-01',
    tanggal: '2026-07-03',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '702/SIO-LAP',
    nominal: 1350000,
    deskripsiBantuan: 'Santunan Asnaf Fakir & Paket Pangan Khusus',
    tahun: 2026
  },
  {
    id: 'tx-702-02',
    transactionRef: 'REF-2026-07-002', // SAMA dengan tx-701-02
    mustahikId: 'mst-02',
    tanggal: '2026-07-05',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '702/SIO-LAP',
    nominal: 1350000,
    deskripsiBantuan: 'Santunan Rutin Asnaf Fakir Lansia Terlantar',
    tahun: 2026
  },
  {
    id: 'tx-702-03',
    transactionRef: 'REF-2026-07-005', // SAMA dengan tx-701-05
    mustahikId: 'mst-05',
    tanggal: '2026-07-12',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '702/SIO-LAP',
    nominal: 1351000,
    deskripsiBantuan: 'Santunan Asnaf Fakir & Dukungan Gizi Keluarga Rentan',
    tahun: 2026
  },
  {
    id: 'tx-702-04',
    transactionRef: 'REF-2026-07-007', // SAMA dengan tx-701-07
    mustahikId: 'mst-07',
    tanggal: '2026-07-18',
    program: 'Bontang Berkah',
    asnaf: 'Fakir',
    sumberLaporan: '702/SIO-LAP',
    nominal: 1351000,
    deskripsiBantuan: 'Santunan Asnaf Fakir Pengobatan Kronis & Sembako',
    tahun: 2026
  }
];

// Helper deduplikasi transaksi antar laporan
export function getDeduplicatedTransactions(transactions: SioLapTransaction[]): (SioLapTransaction & { sumberGabungan?: string })[] {
  const map = new Map<string, SioLapTransaction & { sumberGabungan?: string }>();

  for (const tx of transactions) {
    if (map.has(tx.transactionRef)) {
      const existing = map.get(tx.transactionRef)!;
      // Mark as combined source if came from both
      if (existing.sumberLaporan !== tx.sumberLaporan) {
        existing.sumberGabungan = `${existing.sumberLaporan} & ${tx.sumberLaporan}`;
      }
    } else {
      map.set(tx.transactionRef, { ...tx, sumberGabungan: tx.sumberLaporan });
    }
  }

  return Array.from(map.values());
}

/**
 * Data Mustahik Sampel UAT BAZNAS Kota Bontang
 * NIK dan Nomor Telepon dijamin berupa data tiruan/disamarkan demi kepatuhan perlindungan data pribadi.
 */
export const MUSTAHIK_DATA: Mustahik[] = [
  {
    id: 'mst-01',
    nrm: 'NRM-BTG-2026-001',
    nama: 'Syahril Anwar',
    inisial: 'SA',
    nikDisamarkan: '647401******0002',
    nikAsli: '6474011204680002 (Tiruan)',
    teleponDisamarkan: '0812-****-3310',
    teleponAsli: '0812-5891-3310 (Tiruan)',
    alamatLengkap: 'Jl. Sam Ratulangi No. 14 RT 08, Kelurahan Tanjung Laut Indah',
    alamatDisamarkan: 'Jl. Sam Ratulangi RT 08, Tanjung Laut Indah',
    kelurahanId: 'tanjung-laut-indah',
    kelurahan: 'Tanjung Laut Indah',
    kecamatan: 'Bontang Selatan',
    asnafUtama: 'Fakir',
    programUtama: 'Bontang Berkah',
    lat: 0.1128,
    lng: 117.4942,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Menumpang',
      jenisDinding: 'Kayu Lapuk / Papan Bekas',
      jenisLantai: 'Papan Kayu Renggang',
      jenisAtap: 'Seng Karatan / Bocor',
      sanitasi: 'MCK Komunal / Luar',
      sumberAir: 'Sumur Gali / Tadah Hujan',
      dayaListrik: '450 VA (Subsidi)',
      catatanSurvei: 'Lansia 58 tahun dengan penurunan penglihatan, tinggal bersama 1 anak putus sekolah. Rumah panggung kayu di atas pasang surut air laut dengan tiang pondasi mulai miring.'
    },
    fotoRumah: [
      {
        id: 'p1',
        title: 'Tampak Depan Rumah Panggung Pesisir',
        description: 'Tampak fasad rumah panggung kayu lapuk pesisir pantai dengan atap seng berkarat hasil survei verifikasi amil BAZNAS.',
        url: '/src/assets/images/survey_rumah_panggung_1794372220967.jpg'
      },
      {
        id: 'p2',
        title: 'Kondisi Lantai & Bilik Ruang Utama',
        description: 'Lantai papan renggang kayu ulin tua dengan tambalan seadanya dan sekat dinding tipis.',
        url: '/src/assets/images/survey_dinding_lantai_1794372222386.jpg'
      },
      {
        id: 'p3',
        title: 'Dapur & Area Masak Luar',
        description: 'Dapur darurat terbuka memanfaatkan tungku kayu tanpa fasilitas sanitasi standar.',
        url: '/src/assets/images/survey_dapur_sanitasi_1794372223003.jpg'
      }
    ]
  },
  {
    id: 'mst-02',
    nrm: 'NRM-BTG-2026-002',
    nama: 'Halimah binti Mansur',
    inisial: 'HM',
    nikDisamarkan: '647402******0005',
    nikAsli: '6474025102550005 (Tiruan)',
    teleponDisamarkan: '0852-****-8841',
    teleponAsli: '0852-4712-8841 (Tiruan)',
    alamatLengkap: 'Gg. Duyung 4 No. 21 RT 15, Kelurahan Berbas Pantai',
    alamatDisamarkan: 'Gg. Duyung 4 RT 15, Berbas Pantai',
    kelurahanId: 'berbas-pantai',
    kelurahan: 'Berbas Pantai',
    kecamatan: 'Bontang Selatan',
    asnafUtama: 'Fakir',
    programUtama: 'Bontang Berkah',
    lat: 0.0985,
    lng: 117.4915,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Milik Sendiri (Tidak Bersertifikat)',
      jenisDinding: 'Papan / Seng',
      jenisLantai: 'Papan Kayu Renggang',
      jenisAtap: 'Seng Karatan / Bocor',
      sanitasi: 'MCK Komunal / Luar',
      sumberAir: 'PDAM Menumpang',
      dayaListrik: 'Menumpang Tetangga',
      catatanSurvei: 'Lansia janda dhuafa usia 71 tahun, tidak memiliki sanak famili terdekat. Bergantung dari santunan tetangga dan beras zakat BAZNAS.'
    },
    fotoRumah: [
      {
        id: 'p2-1',
        title: 'Fasad Depan Rumah Berbas Pantai',
        description: 'Dinding terpal dan papan bekas penahan angin laut pesisir Bontang Selatan.',
        url: '/src/assets/images/survey_rumah_panggung_1794372220967.jpg'
      },
      {
        id: 'p2-2',
        title: 'Bilik Tidur Lansia',
        description: 'Tempat tidur sederhana di atas lantai papan kayu berjarak dengan air pasang.',
        url: '/src/assets/images/survey_dinding_lantai_1794372222386.jpg'
      }
    ]
  },
  {
    id: 'mst-03',
    nrm: 'NRM-BTG-2026-003',
    nama: 'Rahmat Hidayatullah',
    inisial: 'RH',
    nikDisamarkan: '647401******0008',
    nikAsli: '6474011809820008 (Tiruan)',
    teleponDisamarkan: '0813-****-9012',
    teleponAsli: '0813-9821-9012 (Tiruan)',
    alamatLengkap: 'Jl. Selat Makassar RT 19 No. 45, Kelurahan Tanjung Laut',
    alamatDisamarkan: 'Jl. Selat Makassar RT 19, Tanjung Laut',
    kelurahanId: 'tanjung-laut',
    kelurahan: 'Tanjung Laut',
    kecamatan: 'Bontang Selatan',
    asnafUtama: 'Miskin',
    programUtama: 'Bontang Berkah',
    lat: 0.1152,
    lng: 117.4825,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Sewa / Kontrak',
      jenisDinding: 'Semi Permanen',
      jenisLantai: 'Semen Kasar',
      jenisAtap: 'Asbes Bekas',
      sanitasi: 'Jamban Sederhana',
      sumberAir: 'PDAM Menumpang',
      dayaListrik: '450 VA (Subsidi)',
      catatanSurvei: 'Kepala keluarga buruh harian lepas dengan tanggungan 4 anak sekolah. Penghasilan tidak menentu di bawah upah minimum.'
    },
    fotoRumah: [
      {
        id: 'p3-1',
        title: 'Tampak Muka Rumah Kontrakan Sederhana',
        description: 'Bangunan semi permanen berdinding batako tanpa plester dan atap seng.',
        url: '/src/assets/images/survey_rumah_semipermanen_1794372223131.jpg'
      }
    ]
  },
  {
    id: 'mst-04',
    nrm: 'NRM-BTG-2026-004',
    nama: 'Kasim bin Arsyad',
    inisial: 'KA',
    nikDisamarkan: '647403******0004',
    nikAsli: '6474031505740004 (Tiruan)',
    teleponDisamarkan: '0821-****-1189',
    teleponAsli: '0821-3420-1189 (Tiruan)',
    alamatLengkap: 'Kampung Selambai RT 03 No. 12, Kelurahan Loktuan',
    alamatDisamarkan: 'Kampung Selambai RT 03, Loktuan',
    kelurahanId: 'loktuan',
    kelurahan: 'Loktuan',
    kecamatan: 'Bontang Utara',
    asnafUtama: 'Miskin',
    programUtama: 'Bontang Berkah',
    lat: 0.1661,
    lng: 117.4882,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Menumpang',
      jenisDinding: 'Papan / Seng',
      jenisLantai: 'Papan Kayu Renggang',
      jenisAtap: 'Seng Gelombang',
      sanitasi: 'MCK Komunal / Luar',
      sumberAir: 'Sumur Gali / Tadah Hujan',
      dayaListrik: '450 VA (Subsidi)',
      catatanSurvei: 'Nelayan buruh jaring pesisir Selambai, perahu sewa bocor. Istri sakit lambung menahun membutuhkan pengobatan berkala.'
    },
    fotoRumah: [
      {
        id: 'p4-1',
        title: 'Hunian Pesisir Kampung Selambai',
        description: 'Tampak jembatan titian kayu dan rumah panggung nelayan Loktuan.',
        url: '/src/assets/images/survey_rumah_panggung_1794372220967.jpg'
      },
      {
        id: 'p4-2',
        title: 'Area Dapur Selambai',
        description: 'Kondisi dapur nelayan tradisional berlantai papan sederhana.',
        url: '/src/assets/images/survey_dapur_sanitasi_1794372223003.jpg'
      }
    ]
  },
  {
    id: 'mst-05',
    nrm: 'NRM-BTG-2026-005',
    nama: 'Aminah Wulandari',
    inisial: 'AW',
    nikDisamarkan: '647403******0011',
    nikAsli: '6474036008690011 (Tiruan)',
    teleponDisamarkan: '0853-****-4456',
    teleponAsli: '0853-7621-4456 (Tiruan)',
    alamatLengkap: 'Jl. Tari Jepen No. 09 RT 11, Kelurahan Guntung',
    alamatDisamarkan: 'Jl. Tari Jepen RT 11, Guntung',
    kelurahanId: 'guntung',
    kelurahan: 'Guntung',
    kecamatan: 'Bontang Utara',
    asnafUtama: 'Fakir',
    programUtama: 'Bontang Berkah',
    lat: 0.1812,
    lng: 117.4735,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Menumpang',
      jenisDinding: 'Kayu Lapuk / Papan Bekas',
      jenisLantai: 'Tanah',
      jenisAtap: 'Seng Karatan / Bocor',
      sanitasi: 'MCK Komunal / Luar',
      sumberAir: 'Sumur Gali / Tadah Hujan',
      dayaListrik: 'Menumpang Tetangga',
      catatanSurvei: 'Ibu tunggal merawat 1 anak disabilitas fisik dan 1 balita. Memerlukan bantuan makanan gizi dan dukungan susu khusus.'
    },
    fotoRumah: [
      {
        id: 'p5-1',
        title: 'Dinding Belakang Rumah Guntung',
        description: 'Dinding kayu dan seng tambalan rentan terpaan angin kencang.',
        url: '/src/assets/images/survey_dinding_lantai_1794372222386.jpg'
      },
      {
        id: 'p5-2',
        title: 'Fasilitas Masak Sederhana',
        description: 'Dapur terbuka dengan peralatan masak minim.',
        url: '/src/assets/images/survey_dapur_sanitasi_1794372223003.jpg'
      }
    ]
  },
  {
    id: 'mst-06',
    nrm: 'NRM-BTG-2026-006',
    nama: 'Baharuddin Yusuf',
    inisial: 'BY',
    nikDisamarkan: '647402******0007',
    nikAsli: '6474020303650007 (Tiruan)',
    teleponDisamarkan: '0812-****-7780',
    teleponAsli: '0812-3344-7780 (Tiruan)',
    alamatLengkap: 'Jl. Sultan Hasanuddin RT 24 No. 88, Kelurahan Berbas Tengah',
    alamatDisamarkan: 'Jl. Sultan Hasanuddin RT 24, Berbas Tengah',
    kelurahanId: 'berbas-tengah',
    kelurahan: 'Berbas Tengah',
    kecamatan: 'Bontang Selatan',
    asnafUtama: 'Miskin',
    programUtama: 'Bontang Berkah',
    lat: 0.1068,
    lng: 117.4855,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Sewa / Kontrak',
      jenisDinding: 'Semi Permanen',
      jenisLantai: 'Semen Kasar',
      jenisAtap: 'Seng Gelombang',
      sanitasi: 'Jamban Sederhana',
      sumberAir: 'PDAM Menumpang',
      dayaListrik: '450 VA (Subsidi)',
      catatanSurvei: 'Tukang becak kayuh dan kuli angkut pasar Berebas. Mengeluhkan penurunan penumpang signifikan, tunggakan sewa rumah 2 bulan.'
    },
    fotoRumah: [] // Foto belum tersedia (untuk menguji kondisi "Foto belum tersedia")
  },
  {
    id: 'mst-07',
    nrm: 'NRM-BTG-2026-007',
    nama: 'Nur Hayati',
    inisial: 'NH',
    nikDisamarkan: '647403******0019',
    nikAsli: '6474034401580019 (Tiruan)',
    teleponDisamarkan: '0822-****-6632',
    teleponAsli: '0822-8921-6632 (Tiruan)',
    alamatLengkap: 'Jl. Batu Sahasa No. 17 RT 05, Kelurahan Bontang Kuala',
    alamatDisamarkan: 'Jl. Batu Sahasa RT 05, Bontang Kuala',
    kelurahanId: 'bontang-kuala',
    kelurahan: 'Bontang Kuala',
    kecamatan: 'Bontang Utara',
    asnafUtama: 'Fakir',
    programUtama: 'Bontang Berkah',
    lat: 0.1375,
    lng: 117.5132,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Menumpang',
      jenisDinding: 'Kayu Lapuk / Papan Bekas',
      jenisLantai: 'Papan Kayu Renggang',
      jenisAtap: 'Seng Karatan / Bocor',
      sanitasi: 'MCK Komunal / Luar',
      sumberAir: 'Air Isi Ulang',
      dayaListrik: 'Menumpang Tetangga',
      catatanSurvei: 'Janda dhuafa lansia usia 68 tahun penderita stroke ringan di pemukiman atas air Bontang Kuala. Dibantu warga sekitar untuk makan harian.'
    },
    fotoRumah: [
      {
        id: 'p7-1',
        title: 'Fasad Anjungan Kayu Ulin',
        description: 'Tampak titian ulin dan dinding kayu rumah atas air Bontang Kuala.',
        url: '/src/assets/images/survey_rumah_panggung_1794372220967.jpg'
      },
      {
        id: 'p7-2',
        title: 'Bilik Ruang Dalam Atas Air',
        description: 'Bilik lantai papan kayu renggang di atas pasang surut air laut Bontang Kuala.',
        url: '/src/assets/images/survey_dinding_lantai_1794372222386.jpg'
      }
    ]
  },
  {
    id: 'mst-08',
    nrm: 'NRM-BTG-2026-008',
    nama: 'Darmansyah Saputra',
    inisial: 'DS',
    nikDisamarkan: '647401******0014',
    nikAsli: '6474012211790014 (Tiruan)',
    teleponDisamarkan: '0851-****-9801',
    teleponAsli: '0851-2311-9801 (Tiruan)',
    alamatLengkap: 'Jl. Pontianak RT 12 No. 04, Kelurahan Gunung Telihan',
    alamatDisamarkan: 'Jl. Pontianak RT 12, Telihan',
    kelurahanId: 'telihan',
    kelurahan: 'Telihan',
    kecamatan: 'Bontang Barat',
    asnafUtama: 'Miskin',
    programUtama: 'Bontang Berkah',
    lat: 0.1315,
    lng: 117.4392,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Milik Sendiri (Tidak Bersertifikat)',
      jenisDinding: 'Semi Permanen',
      jenisLantai: 'Semen Kasar',
      jenisAtap: 'Seng Gelombang',
      sanitasi: 'Pribadi Tidak Layak',
      sumberAir: 'Sumur Gali / Tadah Hujan',
      dayaListrik: '450 VA (Subsidi)',
      catatanSurvei: 'Pekerja serabutan kebun sayur, penghasilan tidak tentu rata-rata Rp30.000/hari saat musim kemarau.'
    },
    fotoRumah: [
      {
        id: 'p8-1',
        title: 'Pekarangan & Rumah Telihan',
        description: 'Bangunan semi permanen berdinding separuh batako dengan kondisi atap seng sering bocor saat hujan.',
        url: '/src/assets/images/survey_rumah_semipermanen_1794372223131.jpg'
      }
    ]
  },
  {
    id: 'mst-09',
    nrm: 'NRM-BTG-2026-009',
    nama: 'Siti Rohani',
    inisial: 'SR',
    nikDisamarkan: '647402******0023',
    nikAsli: '6474026307840023 (Tiruan)',
    teleponDisamarkan: '0813-****-5524',
    teleponAsli: '0813-8832-5524 (Tiruan)',
    alamatLengkap: 'Jl. Pupuk Raya RT 07 No. 16, Kelurahan Belimbing',
    alamatDisamarkan: 'Jl. Pupuk Raya RT 07, Belimbing',
    kelurahanId: 'belimbing',
    kelurahan: 'Belimbing',
    kecamatan: 'Bontang Barat',
    asnafUtama: 'Miskin',
    programUtama: 'Bontang Berkah',
    lat: 0.1415,
    lng: 117.4530,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Sewa / Kontrak',
      jenisDinding: 'Papan / Seng',
      jenisLantai: 'Semen Kasar',
      jenisAtap: 'Seng Gelombang',
      sanitasi: 'Jamban Sederhana',
      sumberAir: 'PDAM Menumpang',
      dayaListrik: '450 VA (Subsidi)',
      catatanSurvei: 'Ibu penjual gorengan keliling dengan 3 anak, suami menderita gagal ginjal stadium 3.'
    },
    fotoRumah: [] // Foto belum tersedia (untuk menguji kondisi "Foto belum tersedia")
  },
  {
    id: 'mst-10',
    nrm: 'NRM-BTG-2026-010',
    nama: 'H. Marzuki bin Sanusi',
    inisial: 'MS',
    nikDisamarkan: '647401******0031',
    nikAsli: '6474010804490031 (Tiruan)',
    teleponDisamarkan: '0852-****-1903',
    teleponAsli: '0852-6611-1903 (Tiruan)',
    alamatLengkap: 'Jl. Flores No. 29 RT 14, Kelurahan Satimpo',
    alamatDisamarkan: 'Jl. Flores RT 14, Satimpo',
    kelurahanId: 'satimpo',
    kelurahan: 'Satimpo',
    kecamatan: 'Bontang Selatan',
    asnafUtama: 'Fakir',
    programUtama: 'Bontang Berkah',
    lat: 0.1198,
    lng: 117.4645,
    statusVerifikasi: 'Terverifikasi',
    tahunPenyaluran: [2026],
    kondisiRumah: {
      statusKepemilikan: 'Menumpang',
      jenisDinding: 'Kayu Lapuk / Papan Bekas',
      jenisLantai: 'Papan Kayu Renggang',
      jenisAtap: 'Seng Karatan / Bocor',
      sanitasi: 'MCK Komunal / Luar',
      sumberAir: 'Sumur Gali / Tadah Hujan',
      dayaListrik: '450 VA (Subsidi)',
      catatanSurvei: 'Lansia dhuafa usia 77 tahun tuna netra, tinggal di gubuk pekarangan warga dengan perawatan sukarela dari tetangga.'
    },
    fotoRumah: [
      {
        id: 'p10-1',
        title: 'Gubuk Hunian Lansia Satimpo',
        description: 'Tampak depan gubuk kayu lapuk berdinding terpal bekas di Satimpo.',
        url: '/src/assets/images/survey_rumah_panggung_1794372220967.jpg'
      },
      {
        id: 'p10-2',
        title: 'Area Dapur Darurat',
        description: 'Area masak sederhana di samping gubuk hunian.',
        url: '/src/assets/images/survey_dapur_sanitasi_1794372223003.jpg'
      }
    ]
  }
];

export const INITIAL_USER_ACCOUNTS: UserAccount[] = [
  {
    id: 'usr-1',
    fullName: 'M. Ridwan Syahputra, S.Kom',
    username: 'admin',
    role: 'Admin',
    status: 'Aktif',
    createdAt: '2026-01-10'
  },
  {
    id: 'usr-2',
    fullName: 'Fahrurrazi Pratama, S.Sos',
    username: 'petugas',
    role: 'Petugas',
    status: 'Aktif',
    createdAt: '2026-02-15'
  },
  {
    id: 'usr-3',
    fullName: 'Drs. H. Ahmad Fauzi, M.Si',
    username: 'pimpinan',
    role: 'Pimpinan',
    status: 'Aktif',
    createdAt: '2026-01-05'
  },
  {
    id: 'usr-4',
    fullName: 'Siti Nurhaliza, A.Md',
    username: 'petugas_lapangan2',
    role: 'Petugas',
    status: 'Aktif',
    createdAt: '2026-03-01'
  }
];

export const BAZNAS_PORTAL_URL = 'https://kotabontang.baznas.go.id/';
