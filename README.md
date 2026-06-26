# 📦 Manage Stok - Aplikasi Manajemen Stok & Keuangan

Aplikasi **Manage Stok** adalah platform berbasis web modern untuk mengelola inventaris (stok barang), pencatatan transaksi masuk & keluar, pelaporan keuangan, serta analisis bisnis secara real-time. Proyek ini dibangun menggunakan **React**, **TypeScript**, **Tailwind CSS**, dan diintegrasikan dengan **Supabase** sebagai database dan sistem autentikasi.

Aplikasi ini sangat cocok untuk bisnis skala kecil hingga menengah (UMKM) yang ingin mendigitalisasi pencatatan stok dan laporan keuangannya secara profesional dan transparan.

---

## 🚀 Fitur Utama

1. **Dashboard Interaktif**
   - Ringkasan metrik penting secara real-time (total produk, transaksi hari ini, omzet, dan perkiraan keuntungan).
   - Grafik analitik penjualan dan pengeluaran menggunakan grafik interaktif dari **Recharts**.
   - Notifikasi stok menipis (low stock alerts).

2. **Manajemen Master Data (Master Page)**
   - Pengelolaan data barang/produk lengkap dengan kategori, harga beli, harga jual, dan jumlah stok minimum.
   - Manajemen data Supplier (Pemasok) dan Kategori Barang untuk merapikan inventaris.

3. **Pencatatan Transaksi (Transaksi Page)**
   - Input transaksi masuk (pembelian barang dari supplier) dan transaksi keluar (penjualan ke pelanggan atau penyesuaian stok).
   - Sinkronisasi otomatis ke stok master produk saat transaksi berhasil disimpan.

4. **Manajemen Keuangan (Keuangan Page)**
   - Laporan arus kas masuk dan keluar yang tercatat secara detail.
   - Perhitungan otomatis margin keuntungan bersih (laba/rugi) setelah dikurangi harga modal dan biaya operasional.

5. **Laporan & Ekspor PDF (Laporan Page)**
   - Halaman laporan terpadu yang dapat difilter berdasarkan rentang tanggal atau tipe transaksi.
   - Fitur cetak laporan langsung atau ekspor ke format dokumen **PDF** berkualitas tinggi menggunakan `html2pdf.js` / `react-to-print`.

6. **Autentikasi Pengguna Aman (Supabase Auth)**
   - Halaman login dan pendaftaran akun yang aman untuk memastikan data stok hanya dapat diakses oleh admin atau staf berwenang.

---

## 🛠️ Teknologi & Library yang Digunakan

- **Frontend Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/) (cepat dengan Hot Module Replacement)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (responsif, modern, dan clean)
- **Database & Backend-as-a-Service**: [Supabase](https://supabase.com/) (PostgreSQL database, Realtime subscription, & Auth)
- **State & Form Management**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) untuk validasi input form yang ketat.
- **Charts / Visualisasi**: [Recharts](https://recharts.org/) untuk visualisasi grafik bisnis.
- **Ikon**: [Lucide React](https://lucide.dev/)
- **Ekspor Dokumen**: `html2pdf.js` & `react-to-print`

---

## ⚙️ Persiapan & Cara Menjalankan secara Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi ini di komputer lokal Anda:

### 1. Clone Repository
```bash
git clone https://github.com/username-anda/nama-repo-anda.git
cd nama-repo-anda
```

### 2. Install Dependensi
Gunakan npm untuk mengunduh library yang dibutuhkan:
```bash
npm install
```

### 3. Konfigurasi Database Supabase
Aplikasi ini membutuhkan database PostgreSQL dari Supabase.
1. Buat proyek baru di dashboard [Supabase](https://supabase.com/).
2. Masuk ke menu **SQL Editor** di dashboard Supabase Anda.
3. Buka file [supabase/schema.sql](file:///d:/Kuliah/portofolio_1/manage%20stok/supabase/schema.sql) di dalam proyek ini, lalu salin (copy) seluruh kodenya.
4. Tempel (paste) kode SQL tersebut ke dalam SQL Editor Supabase dan klik **Run** untuk membuat tabel, relasi, dan kebijakan keamanan yang dibutuhkan.

### 4. Setup Environment Variables (.env)
1. Buat salinan file `.env.example` dan beri nama `.env`:
   ```bash
   cp .env.example .env
   ```
2. Buka file `.env` baru tersebut, lalu isi kredensial Supabase Anda (dapat ditemukan di menu **Project Settings > API** di Supabase):
   ```env
   VITE_SUPABASE_URL=https://proyek-anda.supabase.co
   VITE_SUPABASE_ANON_KEY=token-anon-anda-di-sini
   ```

### 5. Jalankan Aplikasi
Jalankan server pengembangan lokal:
```bash
npm run dev
```
Aplikasi akan terbuka secara otomatis di browser Anda (biasanya di `http://localhost:5173`).

---

## 📂 Struktur Folder Proyek

```text
├── .env.example        # Template konfigurasi environment variables
├── .gitignore          # File untuk mengecualikan file sensitif (.env, node_modules)
├── index.html          # Entry point HTML utama
├── package.json        # Dependensi dan script NPM
├── supabase/
│   └── schema.sql      # Struktur database & tabel untuk disetup di Supabase
└── src/
    ├── App.tsx         # Setup Routing, AuthProvider, dan ToastProvider
    ├── main.tsx        # Render react app
    ├── components/     # Komponen UI global/reusable
    ├── contexts/       # Context Provider (Auth, Toast, dll)
    ├── features/       # Logika bisnis per fitur (Dashboard, Transaksi, dll)
    ├── layouts/        # Layout layout halaman (seperti Sidebar/Navbar)
    ├── lib/            # Inisialisasi library pihak ketiga (misalnya supabaseClient.ts)
    ├── pages/          # Halaman utama aplikasi (Dashboard, Master, Transaksi, Laporan, Keuangan)
    └── utils/          # Fungsi utility pembantu (format mata uang, tanggal, dll)
```
