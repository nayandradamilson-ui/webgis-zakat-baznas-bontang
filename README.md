# WebGIS dan Dashboard Penyaluran Zakat BAZNAS Kota Bontang

Prototipe aplikasi web untuk memantau penyaluran zakat BAZNAS Kota Bontang: dashboard ringkasan penyaluran, peta sebaran mustahik (WebGIS), detail mustahik, dan pengelolaan pengguna berbasis peran.

Capstone Project, skema EPD 2: *Perancangan WebGIS dan Dashboard Penyaluran Zakat BAZNAS Kota Bontang*
Vincentius Nayandra Damilson, D3 Teknik Informatika, Politeknik Negeri Samarinda.

## Fitur

| Fitur | Keterangan |
|---|---|
| Login berbasis peran | Admin, Petugas, Pimpinan |
| Dashboard | Filter tahun, kecamatan, kelurahan, program, asnaf; kartu KPI; grafik penyaluran per kelurahan; ringkasan per program dan asnaf |
| WebGIS Mustahik | Peta Leaflet + OpenStreetMap Kota Bontang (3 kecamatan, 15 kelurahan), marker mustahik, popup, pencarian nama/NRM |
| Detail Mustahik | Identitas, kondisi rumah, foto survei, riwayat penyaluran (Laporan 701/SIO-LAP dan 702/SIO-LAP) |
| Kelola Pengguna | Tambah akun dan ubah status akun (khusus Admin) |
| Pembatasan akses | Petugas dan Pimpinan tidak bisa membuka Kelola Pengguna; NIK, telepon, dan alamat lengkap disamarkan untuk Pimpinan |

## Hak akses

| Menu | Admin | Petugas | Pimpinan |
|---|---|---|---|
| Dashboard | Ya | Ya | Ya |
| WebGIS | Ya | Ya | Ya |
| Detail Mustahik | Lengkap | Lengkap | Disamarkan |
| Kelola Pengguna | Ya | Tidak | Tidak |

## Teknologi

React 19, TypeScript, Vite, Tailwind CSS, Leaflet, lucide-react, motion.

## Menjalankan secara lokal

Prasyarat: Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Build produksi:

```bash
npm run build
npm run preview
```

## Akun uji (UAT)

Login masih berupa simulasi: pilih peran di halaman login, lalu masuk.

| Peran | Username | Password |
|---|---|---|
| Admin | admin | admin123 |
| Petugas | petugas | petugas123 |
| Pimpinan | pimpinan | pimpinan123 |

## Data

Data sampel UAT periode 1–31 Juli 2026 ada di `src/data/baznasData.ts`. NIK dan nomor telepon adalah data tiruan atau disamarkan. Bagian simulasi diberi label "Data simulasi UI".

## Struktur folder

```
src/
  components/   Header, Sidebar, MustahikMap, Toast
  views/        Login, Dashboard, WebGis, DetailMustahik, UserManagement, AccessDenied
  data/         Data sampel UAT
  assets/       Foto survei kondisi rumah
```

## Pengembangan berikutnya

- Menghubungkan ke basis data skema EPD 1 melalui backend Node.js
- Autentikasi sungguhan (hash password, sesi/token)
- Input data dan titik lokasi mustahik baru dari peta
