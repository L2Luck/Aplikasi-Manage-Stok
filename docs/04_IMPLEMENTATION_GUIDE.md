
# Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana

# 04_IMPLEMENTATION_GUIDE.md

Version 1.0

---

# Table of Contents

1. Tech Stack
2. Development Philosophy
3. Folder Structure
4. Library Recommendation
5. Environment Variables
6. State Management
7. Routing
8. Component Strategy
9. Supabase Client
10. Service Layer

---

# 1. Tech Stack

Frontend:

React

Vite

TypeScript

Tailwind CSS

---

Database:

Supabase PostgreSQL

---

Authentication:

Supabase Auth

---

Hosting:

Vercel

---

# 2. Development Philosophy

Project menggunakan prinsip:

Simple First.

---

Tidak menggunakan:

Redux

Zustand

React Query

Prisma

Express

Next.js

Microservice

Clean Architecture yang terlalu kompleks

---

Tujuan:

Mempermudah maintenance.

Mempermudah AI Agent.

Mempermudah debugging.

---

# 3. Folder Structure

src

├── components

├── pages

├── layouts

├── services

├── hooks

├── lib

├── types

├── utils

├── constants

├── contexts

├── routes

├── assets

└── App.tsx

---

# Components

Reusable component.

---

# Pages

Halaman utama.

---

# Services

Seluruh operasi Supabase.

---

# Hooks

Custom hook.

---

# Lib

Konfigurasi.

---

# Types

TypeScript interfaces.

---

# Utils

Formatter dan helper.

---

# Constants

Konstanta aplikasi.

---

# Contexts

Auth Context.

---

# Routes

Router.

---

# 4. Library Recommendation

React Router DOM

---

Supabase JS

---

Tailwind CSS

---

shadcn/ui

---

Lucide React

---

React Hook Form

---

Zod

---

Recharts

---

react-to-print

---

html2pdf.js

---

date-fns

---

Tidak menggunakan library lain apabila tidak benar-benar diperlukan.

---

# 5. Environment Variables

VITE_SUPABASE_URL

---

VITE_SUPABASE_ANON_KEY

---

Tidak menyimpan key secara hardcode.

---

# 6. State Management

Menggunakan:

useState

useContext

---

Tidak menggunakan Redux.

---

Tidak menggunakan Zustand.

---

Auth menggunakan:

AuthContext.

---

# 7. Routing

/login

/dashboard

/master

/transaksi

/laporan

/keuangan

---

Tidak membuat route terlalu banyak.

---

Navigasi internal menggunakan Tab.

---

# 8. Component Strategy

Component dibagi menjadi:

Base Component

Feature Component

Page Component

---

# Base Component

Button

Input

Card

Dialog

Toast

Table

Badge

Skeleton

---

# Feature Component

BarangTable

OutletTable

PembelianForm

PenjualanForm

PengeluaranForm

LoadinganTable

DashboardCard

KeuanganCard

---

# Page Component

DashboardPage

MasterPage

TransaksiPage

LaporanPage

KeuanganPage

---

# 9. Supabase Client

lib/supabase.ts

---

Hanya ada satu Supabase Client.

---

Seluruh service menggunakan client ini.

---

# 10. Service Layer

services

├── barangService

├── outletService

├── pembelianService

├── penjualanService

├── pengeluaranService

├── keuanganService

├── dashboardService

└── laporanService

---

Seluruh query database dilakukan di service.

---

Page tidak langsung mengakses Supabase.



# 11. TypeScript Strategy

Semua data harus memiliki type.

---

Folder:

types

---

Contoh:

barang.ts

outlet.ts

pembelian.ts

penjualan.ts

pengeluaran.ts

keuangan.ts

dashboard.ts

---

Tidak menggunakan any.

---

Gunakan:

interface

atau

type

---

# 12. Utils

Folder:

utils

---

Berisi:

currency.ts

date.ts

number.ts

nota.ts

validation.ts

---

# currency.ts

Digunakan untuk:

Format Rupiah.

---

Contoh:

1500000

↓

Rp 1.500.000

---

# date.ts

Digunakan untuk:

Format tanggal.

---

# number.ts

Digunakan untuk:

Perhitungan angka.

---

# nota.ts

Digunakan untuk:

Generator nomor nota.

---

# validation.ts

Digunakan untuk:

Validasi tambahan.

---

# 13. Constants

Folder:

constants

---

kategoriPengeluaran

---

metodePembayaran

---

menuItems

---

dashboardCards

---

# 14. Hooks

Folder:

hooks

---

Custom Hooks:

useAuth

---

useToast

---

useCurrency

---

useDate

---

useDebounce

---

Tidak membuat hook yang terlalu kompleks.

---

# 15. Validation Pattern

Menggunakan:

React Hook Form

+

Zod

---

Setiap form memiliki schema sendiri.

---

Contoh:

barangSchema

outletSchema

pembelianSchema

penjualanSchema

pengeluaranSchema

keuanganSchema

---

Validasi dilakukan sebelum submit.

---

# 16. Error Handling Pattern

Gunakan:

try

catch

---

Semua service harus:

return

success

message

data

---

Contoh:

success

true

message

"Data berhasil disimpan."

---

atau

success

false

message

"Terjadi kesalahan."

---

# 17. Toast Pattern

Success

Hijau

---

Error

Merah

---

Warning

Orange

---

Info

Biru

---

Seluruh operasi:

Tambah

Edit

Hapus

Simpan

menggunakan toast.

---

# 18. Loading Pattern

Menggunakan:

Skeleton.

---

Tidak menggunakan:

Full Screen Spinner.

---

# 19. Empty State

Tampilkan pesan:

Belum ada data.

---

Disertai tombol:

Tambah Data

---

# 20. Confirmation Dialog

Digunakan sebelum:

Hapus Barang

---

Hapus Outlet

---

Hapus Pembelian

---

Logout

---

# 21. Search Pattern

Autocomplete.

---

Debounce:

300 ms.

---

Case insensitive.

---

# 22. Currency Input

Seluruh nominal:

Harga Jual

Harga Kulakan

Piutang

Cash

Rekening

Hutang

Jumlah Pengeluaran

---

menggunakan Currency Input.

---

Tidak menggunakan text biasa.

---

# 23. Date Input

Seluruh tanggal menggunakan:

Calendar Picker.

---

Tidak menggunakan input text.

---

# 24. Pagination

Versi pertama:

Tidak menggunakan pagination.

---

Gunakan:

Load More

atau

Infinite Scroll.

---

# 25. Table Pattern

Desktop:

Table.

---

Mobile:

Card List.

---

Tidak memaksa tabel horizontal pada HP.

---

# 26. Modal Pattern

Desktop:

Dialog.

---

Mobile:

Full Screen Modal.

---

# 27. Print Pattern

Menggunakan:

react-to-print.

---

Format:

A4.

---

58 mm Thermal Printer.

---

# 28. PDF Pattern

Menggunakan:

html2pdf.js.

---

Digunakan pada:

Nota

Laporan Penjualan

Loadingan

---

# 29. Chart Pattern

Menggunakan:

Recharts.

---

Grafik:

Penjualan Bulanan.

---

Bar Chart.

---

# 30. Responsive Pattern

Mobile First.

---

Desain HP terlebih dahulu.

---

Desktop adalah adaptasi dari desain mobile.



# 31. Pembelian Flow

User Input

↓

Validasi Form

↓

Cari Barang

↓

Barang sudah ada?

↓

Ya

↓

Simpan Pembelian

↓

Tambah stok_saat_ini

↓

Tambah batch_fifo

↓

Update harga jual

↓

Selesai

---

Barang belum ada

↓

Buat master_barang

↓

Simpan pembelian

↓

Tambah stok_saat_ini

↓

Tambah batch_fifo

↓

Selesai

---

# 32. Pembelian Service Pattern

PembelianService

↓

insert pembelian

↓

insert pembelian_items

↓

insert batch_fifo

↓

update master_barang

↓

return success

---

Semua proses harus atomik.

---

Jika salah satu gagal:

Rollback seluruh proses.

---

# 33. Penjualan Flow

Input Header

Tanggal

Outlet

---

Input Detail

Daftar Barang

Jumlah

---

Validasi stok

↓

Stok cukup?

↓

Ya

↓

Proses FIFO

↓

Kurangi stok

↓

Simpan penjualan

↓

Simpan penjualan_items

↓

Simpan batch_fifo_usage

↓

Generate nota

↓

Selesai

---

Tidak

↓

Batalkan transaksi

---

# 34. FIFO Engine

Input:

barang_id

jumlah_dijual

---

Cari:

batch_fifo

yang memiliki:

jumlah_sisa > 0

---

Urutkan:

created_at ASC

---

Loop:

selama jumlah_dijual > 0

---

Ambil batch tertua.

---

Kurangi jumlah_sisa.

---

Simpan batch_fifo_usage.

---

Lanjut ke batch berikutnya.

---

Berhenti ketika:

jumlah_dijual = 0

---

# 35. batch_fifo_usage Flow

Batch A

100

---

Terjual

40

---

batch_fifo_usage

batch A

40

---

Batch A

jumlah_sisa

60

---

Terjual lagi

20

---

batch_fifo_usage

batch A

20

---

Batch A

jumlah_sisa

40

---

Dengan cara ini histori FIFO tetap terjaga.

---

# 36. Edit Pembelian

User memilih barang.

↓

Tampilkan riwayat pembelian.

↓

Pilih transaksi.

↓

Cari:

batch_fifo_usage

---

Sudah digunakan?

↓

Ya

↓

Tolak edit.

---

Tidak

↓

Update pembelian.

↓

Update batch_fifo.

↓

Update stok.

---

# 37. Hapus Pembelian

Cari:

batch_fifo_usage

---

Sudah digunakan?

↓

Ya

↓

Tolak penghapusan.

---

Tidak

↓

Kurangi stok.

↓

Hapus batch_fifo.

↓

Hapus pembelian_item.

↓

Selesai.

---

# 38. Dashboard Service

dashboardService

↓

getTotalBarang()

---

getPenjualanHariIni()

---

getPengeluaranHariIni()

---

getNilaiModalGudang()

---

getPotensiPenjualan()

---

getTotalAset()

---

getKekayaanBersih()

---

return DashboardData

---

# 39. Nilai Modal Gudang

Cari:

batch_fifo

jumlah_sisa > 0

---

Hitung:

jumlah_sisa

×

harga_kulakan

---

Jumlahkan seluruh batch.

---

Return hasil.

---

Tidak disimpan permanen.

---

# 40. Potensi Penjualan Gudang

Loop seluruh barang.

---

stok_saat_ini

×

harga_jual

---

Jumlahkan.

---

Return hasil.

---

# 41. Total Aset

Nilai Modal Gudang

+

Piutang

+

Cash

+

Rekening

---

Return hasil.

---

# 42. Kekayaan Bersih

Total Aset

-

Hutang

---

Return hasil.

---

# 43. Loadingan Service

Input:

Tanggal

Outlet

---

Cari:

penjualan

↓

penjualan_items

↓

master_barang

---

Gabungkan barang yang sama.

---

Return:

Nama Barang

Jumlah

---

# 44. Nota Service

Generate nomor nota.

---

Simpan nota.

---

Return data.

---

Digunakan oleh:

Preview Nota

Print Nota

PDF Nota

---

# 45. Nomor Nota Pattern

Format:

INV-YYYYMMDD-XXXX

---

Contoh:

INV-20260621-0001

---

Harus unik.

---

# 46. Dashboard Chart

Ambil:

12 bulan terakhir.

---

Kelompokkan berdasarkan bulan.

---

Return:

bulan

total_penjualan

---

Digunakan oleh:

Bar Chart.

---

# 47. Service Naming Convention

barangService

---

outletService

---

pembelianService

---

penjualanService

---

pengeluaranService

---

keuanganService

---

dashboardService

---

laporanService

---

notaService

---

# 48. Response Pattern

Semua service mengembalikan:

success

message

data

---

Contoh:

success

true

---

message

"Data berhasil disimpan."

---

data

{}

---

atau

success

false

---

message

"Terjadi kesalahan."

---

data

null



# 49. Architecture Pattern

Application

↓

Page

↓

Component

↓

Service

↓

Supabase

---

Seluruh logika bisnis berada pada Service Layer.

---

UI hanya bertugas:

- Menampilkan data.
- Mengambil input.
- Menampilkan toast.

---

# 50. Service Layer Structure

services

├── barangService.ts

├── outletService.ts

├── pembelianService.ts

├── penjualanService.ts

├── fifoService.ts

├── pengeluaranService.ts

├── keuanganService.ts

├── dashboardService.ts

├── laporanService.ts

└── notaService.ts

---

# fifoService

Bertanggung jawab untuk:

- Mencari batch FIFO.
- Mengurangi jumlah_sisa.
- Membuat batch_fifo_usage.
- Validasi stok.

---

penjualanService tidak boleh mengandung algoritma FIFO.

---

# 51. Folder Structure

src

├── assets

├── components

│

├── layouts

│

├── pages

│

├── services

│

├── hooks

│

├── contexts

│

├── lib

│

├── routes

│

├── types

│

├── utils

│

├── constants

│

└── App.tsx

---

# 52. Components Structure

components

├── common

├── dashboard

├── master

├── transaksi

├── laporan

├── keuangan

└── ui

---

# common

Komponen umum.

---

# dashboard

DashboardCard

DashboardChart

LowStockCard

---

# master

BarangTable

OutletTable

---

# transaksi

PembelianForm

PenjualanForm

PengeluaranForm

PreviewNotaDialog

---

# laporan

PenjualanTable

LoadinganTable

---

# keuangan

KeuanganCard

AssetCard

---

# ui

Komponen dari shadcn.

---

# 53. Page Structure

pages

├── LoginPage

├── DashboardPage

├── MasterPage

├── TransaksiPage

├── LaporanPage

└── KeuanganPage

---

Setiap halaman hanya bertanggung jawab terhadap tampilan.

---

# 54. Context Structure

contexts

---

AuthContext

---

Digunakan untuk:

- Session.
- User login.
- Logout.

---

Tidak digunakan untuk data transaksi.

---

# 55. Route Protection

Jika belum login

↓

Redirect

↓

/login

---

Jika sudah login

↓

Halaman utama

---

# 56. Layout Structure

Desktop

Sidebar

+

Header

+

Content

---

Mobile

Bottom Navigation

+

Content

---

# 57. Naming Convention

File:

camelCase

---

Component:

PascalCase

---

Folder:

lowercase

---

Table Database:

snake_case

---

Field Database:

snake_case

---

# 58. Utility Structure

utils

---

currency.ts

---

date.ts

---

nota.ts

---

number.ts

---

validation.ts

---

# 59. Constants Structure

constants

---

kategoriPengeluaran.ts

---

metodePembayaran.ts

---

dashboardCard.ts

---

menuItems.ts

---

# 60. Hooks Structure

hooks

---

useAuth

---

useToast

---

useCurrency

---

useDate

---

useDebounce

---

Tidak membuat hook yang kompleks.

---

# 61. Formatter Rules

Seluruh nominal:

Format Rupiah.

---

Seluruh tanggal:

Format Indonesia.

---

Tidak melakukan formatting di database.

---

Formatting hanya dilakukan di frontend.

---

# 62. Dialog Pattern

Desktop

Dialog

---

Mobile

Full Screen Sheet

---

Digunakan pada:

Preview Nota

Tambah Outlet

Edit Outlet

Konfirmasi Hapus

---

# 63. Table Pattern

Desktop

Table

---

Mobile

Card List

---

Tidak memaksakan tabel horizontal pada HP.

---

# 64. Error Handling

Seluruh service menggunakan:

try

catch

---

Return:

success

message

data

---

Tidak melempar error mentah ke UI.

---

# 65. Toast Pattern

Success

Hijau

---

Error

Merah

---

Warning

Orange

---

Info

Biru

---

# 66. Skeleton Pattern

Card Dashboard

---

Table

---

List

---

Menggunakan Skeleton.

---

Tidak menggunakan Full Screen Spinner.



# 67. Project Architecture

Menggunakan:

Feature Based Structure

---

src

├── assets

├── components

│

├── contexts

│

├── layouts

│

├── lib

│

├── routes

│

├── utils

│

├── constants

│

├── types

│

├── features

│

└── App.tsx

---

# 68. Features Structure

features

│

├── auth

├── dashboard

├── barang

├── outlet

├── pembelian

├── fifo

├── penjualan

├── pengeluaran

├── laporan

├── keuangan

└── nota

---

# 69. Internal Structure Per Feature

barang

│

├── components

├── services

├── schemas

├── types

├── hooks

└── utils

---

Contoh:

barang

│

├── components

│   ├── BarangTable.tsx

│   └── BarangCard.tsx

│

├── services

│   └── barangService.ts

│

├── schemas

│   └── barangSchema.ts

│

├── types

│   └── barangType.ts

│

├── hooks

│   └── useBarang.ts

│

└── utils

│   └── barangFormatter.ts

---

# 70. FIFO Feature

fifo

│

├── services

│

├── types

│

└── utils

---

fifoService bertugas:

- Validasi stok.
- Ambil batch FIFO.
- Kurangi jumlah_sisa.
- Membuat batch_fifo_usage.

---

# 71. Auth Feature

auth

│

├── components

├── services

├── hooks

├── types

└── pages

---

Halaman:

LoginPage

---

# 72. Dashboard Feature

dashboard

│

├── components

├── services

├── hooks

└── types

---

Komponen:

DashboardCard

DashboardChart

LowStockCard

---

# 73. Penjualan Feature

penjualan

│

├── components

├── services

├── schemas

├── types

├── hooks

└── pages

---

Komponen:

PenjualanForm

PreviewNotaDialog

PenjualanCard

---

# 74. Nota Feature

nota

│

├── components

├── services

├── utils

└── types

---

Digunakan oleh:

Preview nota.

Print nota.

PDF nota.

---

# 75. Development Sequence

Tahapan implementasi dilakukan secara berurutan.

---

STEP 1

Supabase Setup

---

STEP 2

Authentication

---

STEP 3

Layout

Sidebar

Header

Bottom Navigation

---

STEP 4

Master Barang

---

STEP 5

Master Outlet

---

STEP 6

Pembelian

---

STEP 7

FIFO Engine

---

STEP 8

Penjualan

---

STEP 9

Nota

---

STEP 10

Pengeluaran

---

STEP 11

Dashboard

---

STEP 12

Laporan Penjualan

---

STEP 13

Loadingan

---

STEP 14

Keuangan

---

STEP 15

Print

---

STEP 16

Export PDF

---

STEP 17

Responsive Optimization

---

STEP 18

Testing

---

STEP 19

Bug Fixing

---

STEP 20

Deployment

---

# 76. Implementation Checklist

Authentication

☐ Login

☐ Logout

☐ Route Protection

---

Master Barang

☐ Tambah Barang

☐ Edit Barang

☐ Hapus Barang

☐ Search Barang

---

Master Outlet

☐ Tambah Outlet

☐ Edit Outlet

☐ Hapus Outlet

☐ Search Outlet

---

Pembelian

☐ Tambah Pembelian

☐ Edit Pembelian

☐ Hapus Pembelian

---

FIFO

☐ Batch FIFO

☐ batch_fifo_usage

☐ Validasi Stok

☐ Pengurangan Batch

---

Penjualan

☐ Multi Item

☐ Validasi Stok

☐ Generate Nota

☐ Preview Nota

---

Pengeluaran

☐ Tambah Pengeluaran

☐ Ringkasan Harian

☐ Ringkasan Mingguan

☐ Ringkasan Bulanan

---

Dashboard

☐ Card

☐ Chart

☐ Low Stock

---

Laporan

☐ Penjualan

☐ Loadingan

---

Keuangan

☐ Total Modal Gudang

☐ Potensi Penjualan

☐ Total Aset

☐ Kekayaan Bersih

---

Print

☐ Nota

☐ Loadingan

☐ Laporan Penjualan

---

PDF

☐ Nota

☐ Loadingan

☐ Laporan Penjualan

---

Responsive

☐ Mobile

☐ Tablet

☐ Desktop

---

Deployment

☐ Vercel

☐ Environment Variable

☐ Production Test



# 77. Atomic Commit Strategy

Setiap fitur harus diselesaikan secara bertahap.

---

Contoh:

Master Barang

↓

Testing

↓

Commit

---

Master Outlet

↓

Testing

↓

Commit

---

Pembelian

↓

Testing

↓

Commit

---

FIFO

↓

Testing

↓

Commit

---

Penjualan

↓

Testing

↓

Commit

---

Dan seterusnya.

---

Tidak membangun seluruh sistem sekaligus.

---

# 78. Coding Rules

Gunakan TypeScript.

---

Tidak menggunakan any.

---

Gunakan interface atau type.

---

Gunakan nama yang jelas.

---

Fungsi harus memiliki satu tanggung jawab.

---

Komponen harus kecil.

---

Jangan membuat file terlalu besar.

---

# 79. DO

Pisahkan logika bisnis dari UI.

---

Gunakan service layer.

---

Gunakan reusable component.

---

Gunakan custom hook sederhana.

---

Gunakan try catch.

---

Gunakan toast.

---

Gunakan loading state.

---

Gunakan confirmation dialog.

---

# 80. DON'T

Jangan query Supabase langsung dari page.

---

Jangan menghitung bisnis di UI.

---

Jangan mencampur FIFO dengan komponen React.

---

Jangan membuat hook terlalu kompleks.

---

Jangan membuat global state yang tidak diperlukan.

---

Jangan over-engineering.

---

Jangan menggunakan dependency yang tidak diperlukan.

---

# 81. Performance Rules

Gunakan debounce pada search.

---

Gunakan lazy loading halaman.

---

Gunakan memo seperlunya.

---

Gunakan skeleton.

---

Hindari query berulang.

---

# 82. Error Prevention Rules

Validasi sebelum simpan.

---

Gunakan confirmation dialog sebelum hapus.

---

Seluruh transaksi penting harus atomik.

---

Tidak boleh ada data setengah tersimpan.

---

Jika proses gagal:

Rollback seluruh transaksi.

---

# 83. AI Agent Rules

AI Agent wajib membaca:

01_SPEC.md

02_DATABASE.md

03_UI_UX.md

04_IMPLEMENTATION_GUIDE.md

---

AI Agent tidak boleh membuat asumsi sendiri.

---

AI Agent tidak boleh mengubah struktur database tanpa alasan yang jelas.

---

AI Agent tidak boleh menambah dependency tanpa kebutuhan yang jelas.

---

AI Agent wajib mengikuti urutan implementasi.

---

AI Agent wajib menjaga konsistensi kode.

---

# 84. Definition of Done

Suatu fitur dianggap selesai apabila:

Requirement terpenuhi.

---

Tidak ada error.

---

Mobile berjalan dengan baik.

---

Desktop berjalan dengan baik.

---

Validasi berjalan.

---

Toast berjalan.

---

Loading state tersedia.

---

Error state tersedia.

---

Sudah diuji.

---

Sudah di-commit.

---

# 85. Feature Completion Checklist

Setiap fitur harus memiliki:

☐ UI

☐ Service

☐ Validation

☐ Error Handling

☐ Loading State

☐ Toast

☐ Responsive Layout

☐ Testing

---

# 86. Production Checklist

☐ Login berhasil.

☐ Dashboard berjalan.

☐ Barang berjalan.

☐ Outlet berjalan.

☐ Pembelian berjalan.

☐ FIFO berjalan.

☐ Penjualan berjalan.

☐ Nota berjalan.

☐ Pengeluaran berjalan.

☐ Laporan berjalan.

☐ Loadingan berjalan.

☐ Keuangan berjalan.

☐ Print berjalan.

☐ PDF berjalan.

☐ Responsive berjalan.

☐ Tidak ada error console.

☐ Environment variable benar.

☐ Supabase terkoneksi.

☐ Deploy berhasil.

---

# 87. Maintenance Rules

Tambahan fitur baru tidak boleh merusak fitur lama.

---

Setiap perubahan harus diuji.

---

Selalu lakukan backup sebelum perubahan besar.

---

Gunakan Git.

---

Gunakan commit kecil.

---

# 88. Future Refactoring

Pada versi berikutnya dapat dipertimbangkan:

React Query

---

PWA

---

Multi User

---

Role Management

---

Supplier

---

Stock Adjustment

---

Retur Penjualan

---

Barcode Scanner

---

Export Excel

---

WhatsApp Integration

---

Advanced Dashboard

---

# 89. Project Philosophy

Sistem dibuat untuk:

Pemilik usaha.

---

Bukan untuk programmer.

---

Prioritas utama:

Sederhana.

Cepat.

Mudah dipahami.

Mobile First.

Minim klik.

Minim input.

Human Error Prevention.

---

# End of Document

04_IMPLEMENTATION_GUIDE.md

Version 1.0

Status:

Completed
