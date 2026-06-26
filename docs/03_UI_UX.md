
# Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana

# 03_UI_UX.md

Version 1.0

---

# Table of Contents

1. UI Philosophy
2. UX Principles
3. Layout Structure
4. Navigation Structure
5. Color System
6. Typography
7. Responsive Rules
8. Dashboard
9. Master
10. Transaksi
11. Laporan
12. Keuangan

---

# 1. UI Philosophy

UI dirancang berdasarkan prinsip:

- Sederhana.
- Cepat.
- Tidak membingungkan.
- Sedikit klik.
- Mobile First.
- Mudah dipahami pemilik usaha.

---

Sistem tidak bertujuan menjadi ERP.

Sistem tidak bertujuan menjadi POS modern.

Tujuan utama:

Membantu pekerjaan sehari-hari pemilik usaha.

---

# 2. UX Principles

## Minimize Click

Usahakan seluruh aktivitas selesai dengan sedikit klik.

---

## Minimize Typing

Sebisa mungkin:

- Dropdown.
- Autocomplete.
- Default Value.

---

## Large Touch Area

Komponen harus nyaman disentuh melalui HP.

---

## One Screen One Purpose

Setiap halaman memiliki tujuan yang jelas.

---

# 3. Layout Structure

Desktop:

Sidebar kiri

+

Header atas

+

Content Area

---

Mobile:

Bottom Navigation

+

Content Area

---

# 4. Navigation Structure

Menu utama:

Dashboard

Master

Transaksi

Laporan

Keuangan

---

# 5. Color System

Primary:

Blue

---

Success:

Green

---

Danger:

Red

---

Warning:

Orange

---

Background:

White

---

Card:

Light Gray

---

# 6. Typography

Heading:

Bold

---

Body:

Regular

---

Ukuran:

14px

16px

18px

24px

---

# 7. Responsive Rules

Mobile First.

---

Desktop:

Sidebar tampil permanen.

---

Mobile:

Menggunakan Bottom Navigation.

---

Table besar menggunakan:

Horizontal Scroll.

---

Popup menggunakan Full Screen Modal pada HP.

---

# 8. Dashboard

Dashboard adalah halaman pertama setelah login.

---

Informasi yang ditampilkan:

- Total Barang
- Total Nilai Modal Gudang
- Total Potensi Penjualan Gudang
- Penjualan Hari Ini
- Pengeluaran Hari Ini
- Total Aset
- Kekayaan Bersih

---

Barang Hampir Habis.

---

Grafik Penjualan.

---

# Desktop Wireframe

--------------------------------

Header

--------------------------------

Sidebar | Dashboard Content

Sidebar | Card

Sidebar | Card

Sidebar | Card

Sidebar | Chart

--------------------------------

---

# Mobile Wireframe

Card

Card

Card

Card

Chart

Bottom Navigation

---

# Dashboard Cards

Card:

Total Barang

---

Card:

Total Nilai Modal Gudang

---

Card:

Potensi Penjualan Gudang

---

Card:

Penjualan Hari Ini

---

Card:

Pengeluaran Hari Ini

---

Card:

Total Aset

---

Card:

Kekayaan Bersih

---

Card:

Barang Stok Menipis

---

# Dashboard Chart

Grafik:

Penjualan Bulanan

---

Jenis:

Bar Chart

---

Jumlah data:

12 bulan terakhir


# 9. Master

Master terdiri dari:

- Barang
- Outlet

---

Navigasi menggunakan Tab.

---

Desktop

[ Barang ] [ Outlet ]

---

Mobile

[ Barang ] [ Outlet ]

---

Tidak menggunakan submenu tambahan.

---

# 9.1 Master Barang

Kolom yang ditampilkan:

- Nama Barang
- Harga Jual
- Stok Saat Ini

Aksi:

- Edit
- Hapus

---

Button:

Tambah Barang

---

Search:

Cari Barang

---

# Desktop Wireframe

-------------------------------------------------

Cari Barang

[________________]

+ Tambah Barang

-------------------------------------------------

Nama Barang

Harga Jual

Stok

Aksi

-------------------------------------------------

Gula

15000

100

Edit Hapus

-------------------------------------------------

Minyak

18000

50

Edit Hapus

-------------------------------------------------

---

# Mobile Wireframe

Cari Barang

[________________]

+ Tambah Barang

--------------------

Gula

Harga Jual : 15000

Stok : 100

Edit Hapus

--------------------

Minyak

Harga Jual : 18000

Stok : 50

Edit Hapus

--------------------

---

# UX Tambah Barang

Ketika tombol:

Tambah Barang

ditekan.

---

Sistem tidak membuka form barang.

---

Sistem langsung mengarahkan pengguna ke:

Transaksi Pembelian.

---

Karena barang baru harus berasal dari pembelian.

---

# UX Edit Barang

Ketika Edit ditekan.

---

Sistem menampilkan:

Riwayat Pembelian Barang.

---

Contoh:

Gula

------------------

01 Januari

Harga Kulakan

10000

Jumlah

100

---

05 Januari

Harga Kulakan

11000

Jumlah

100

---

10 Januari

Harga Kulakan

12000

Jumlah

100

---

Pengguna memilih transaksi pembelian yang ingin diubah.

---

Sistem membuka:

Form Edit Pembelian.

---

# UX Hapus Barang

Barang hanya dapat dihapus apabila:

- Tidak memiliki stok.
- Tidak memiliki transaksi.

---

Jika gagal:

Tampilkan dialog:

Barang tidak dapat dihapus karena masih digunakan.

---

# Search Barang

Search menggunakan:

Autocomplete.

---

Pencarian berdasarkan:

nama_barang

---

Tidak case sensitive.

---

# 9.2 Master Outlet

Kolom:

- Nama Outlet
- Nomor Telepon

Aksi:

- Edit
- Hapus

---

Button:

Tambah Outlet

---

Search:

Cari Outlet

---

# Desktop Wireframe

------------------------------------------------

Cari Outlet

[_______________]

+ Tambah Outlet

------------------------------------------------

Nama Outlet

Nomor Telepon

Aksi

------------------------------------------------

Toko A

0812xxxx

Edit Hapus

------------------------------------------------

Toko B

0821xxxx

Edit Hapus

------------------------------------------------

---

# Mobile Wireframe

Cari Outlet

[_______________]

+ Tambah Outlet

---------------------

Toko A

0812xxxx

Edit Hapus

---------------------

Toko B

0821xxxx

Edit Hapus

---------------------

---

# Popup Tambah Outlet

Nama Outlet

[____________]

Nomor Telepon

[____________]

---

Button:

Simpan

Batal

---

# Popup Edit Outlet

Nama Outlet

[____________]

Nomor Telepon

[____________]

---

Button:

Simpan

Batal

---

# UX Hapus Outlet

Outlet tidak dapat dihapus apabila:

Memiliki transaksi penjualan.

---

Jika gagal:

Tampilkan:

"Outlet tidak dapat dihapus karena masih digunakan."

---

# Search Outlet

Menggunakan:

Autocomplete.

---

Pencarian berdasarkan:

nama_outlet

---

Tidak case sensitive.



# 10. Transaksi

Transaksi terdiri dari:

- Pembelian
- Penjualan
- Pengeluaran

---

Navigasi menggunakan Tab.

Desktop:

[ Pembelian ] [ Penjualan ] [ Pengeluaran ]

---

Mobile:

[ Pembelian ] [ Penjualan ] [ Pengeluaran ]

---

Tidak menggunakan halaman terpisah.

---

# 10.1 Pembelian

Field:

Tanggal

Nama Barang

Harga Kulakan

Harga Jual

Jumlah

---

Button:

Simpan

Batal

---

# Desktop Wireframe

----------------------------------------

Tanggal

[________]

Nama Barang

[________]

Harga Kulakan

[________]

Harga Jual

[________]

Jumlah

[________]

------------------------

Simpan

Batal

----------------------------------------

---

# Mobile Wireframe

Tanggal

[________]

Nama Barang

[________]

Harga Kulakan

[________]

Harga Jual

[________]

Jumlah

[________]

----------------

Simpan

Batal

----------------

---

# UX Nama Barang

Menggunakan:

Searchable Dropdown

Autocomplete

---

Pengguna dapat mengetik:

"Gul"

↓

Muncul:

Gula

Gula Merah

---

Jika barang belum ada:

Muncul:

Tambah Barang Baru

---

Ketika dipilih:

Barang baru akan dibuat otomatis.

---

# UX Simpan Pembelian

Ketika disimpan:

Jika barang belum ada:

- Buat Master Barang.
- Simpan pembelian.
- Tambah stok.
- Tambah batch FIFO.

---

Jika barang sudah ada:

- Simpan pembelian.
- Tambah stok.
- Update harga jual.

---

# 10.2 Penjualan

Satu transaksi dapat berisi banyak barang.

---

Field Header

Tanggal

Outlet

---

Field Detail

Barang

Jumlah

Harga Jual

Total

---

Button

+ Tambah Barang

---

# Desktop Wireframe

Tanggal

[________]

Outlet

[________]

-----------------------------------

Barang

Jumlah

Harga

Total

-----------------------------------

Gula

10

15000

150000

-----------------------------------

Minyak

5

18000

90000

-----------------------------------

+ Tambah Barang

-----------------------------------

Grand Total

240000

-----------------------------------

Simpan

Batal

-----------------------------------

---

# Mobile Wireframe

Tanggal

[________]

Outlet

[________]

------------------

Barang

Gula

Jumlah

10

Harga

15000

Total

150000

------------------

Barang

Minyak

Jumlah

5

Harga

18000

Total

90000

------------------

+ Tambah Barang

------------------

Grand Total

240000

------------------

Simpan

Batal

------------------

---

# UX Outlet

Menggunakan:

Searchable Dropdown.

---

Hanya dapat memilih outlet yang sudah tersedia.

---

Jika outlet belum ada:

Tampilkan:

"Outlet belum tersedia."

---

Button:

Tambah Outlet

---

# UX Barang

Menggunakan:

Autocomplete.

---

Ketika barang dipilih:

Harga jual muncul otomatis.

---

Stok saat ini dapat ditampilkan.

Contoh:

Stok tersedia:

100

---

# UX Tambah Barang

Ketika tombol:

+ Tambah Barang

ditekan.

---

Tambah baris item baru.

---

Tidak membuka halaman baru.

---

# UX Simpan Penjualan

Ketika tombol Simpan ditekan:

1. Validasi stok.
2. Jalankan FIFO.
3. Kurangi stok.
4. Simpan transaksi.
5. Generate nomor nota.
6. Simpan nota.
7. Tampilkan preview nota.

---

# Preview Nota

Nomor Nota

Tanggal

Outlet

-------------------

Daftar Barang

Jumlah

Harga

Subtotal

-------------------

Grand Total

-------------------

Button:

Cetak

Tutup

---

# UX Cetak Nota

Format:

A4

dan

58 mm Thermal Printer.

---

# 10.3 Pengeluaran

Field:

Tanggal

Kategori

Keterangan

Metode Pembayaran

Jumlah

---

Button:

Simpan

Batal

---

# Desktop Wireframe

Tanggal

[________]

Kategori

[________]

Keterangan

[________]

Pembayaran

Cash/Rekening

Jumlah

[________]

----------------

Simpan

Batal

----------------

---

# Mobile Wireframe

Tanggal

[________]

Kategori

[________]

Keterangan

[________]

Pembayaran

Cash/Rekening

Jumlah

[________]

----------------

Simpan

Batal

----------------

---

# Ringkasan Pengeluaran

Hari Ini

Rp xxx

---

Minggu Ini

Rp xxx

---

Bulan Ini

Rp xxx

---

# Kategori Pengeluaran

BBM

Gaji

Listrik

Air

Internet

Operasional

Transportasi

Perawatan Kendaraan

Administrasi

Lain-lain

---

# Metode Pembayaran

Cash

Rekening



# 11. Laporan

Menu laporan terdiri dari:

- Penjualan
- Loadingan

---

Menggunakan Tab Navigation.

Desktop:

[ Penjualan ] [ Loadingan ]

---

Mobile:

[ Penjualan ] [ Loadingan ]

---

# 11.1 Laporan Penjualan

Filter:

Tanggal Awal

Tanggal Akhir

---

Button:

Cari

Print

Export PDF

---

# Desktop Wireframe

Tanggal Awal

[________]

Tanggal Akhir

[________]

Cari

---------------------------------

Nomor Nota

Tanggal

Outlet

Total

---------------------------------

INV001

1 Jan

Toko A

150000

---------------------------------

INV002

1 Jan

Toko B

250000

---------------------------------

Total Penjualan

400000

---------------------------------

Print

Export PDF

---------------------------------

---

# Mobile Wireframe

Tanggal Awal

[________]

Tanggal Akhir

[________]

Cari

---------------------

INV001

1 Jan

Toko A

150000

---------------------

INV002

1 Jan

Toko B

250000

---------------------

Total Penjualan

400000

---------------------

Print

Export PDF

---------------------

---

# UX Laporan Penjualan

Default:

Hari Ini.

---

Pengguna dapat mengubah:

- Harian
- Mingguan
- Bulanan
- Custom

---

# 11.2 Loadingan

Filter:

Tanggal

Outlet

---

Button:

Cari

Print

Export PDF

---

# Desktop Wireframe

Tanggal

[________]

Outlet

[________]

Cari

----------------------------------

Nama Barang

Jumlah

----------------------------------

Gula

10

----------------------------------

Minyak

5

----------------------------------

Print

Export PDF

----------------------------------

---

# Mobile Wireframe

Tanggal

[________]

Outlet

[________]

Cari

------------------

Gula

10

------------------

Minyak

5

------------------

Print

Export PDF

------------------

---

# UX Loadingan

Data diambil dari:

Transaksi Penjualan.

---

Loadingan digunakan sebagai acuan pengiriman.

---

Tidak memiliki tabel tersendiri.

---

# Print Layout Loadingan

Tanggal

Outlet

------------------

Daftar Barang

Jumlah

------------------

Gula

10

Minyak

5

------------------

Total Item

15

------------------

---

# 12. Keuangan

Input Manual:

- Piutang
- Cash
- Rekening
- Hutang

---

Output Otomatis:

- Nilai Modal Gudang
- Potensi Penjualan Gudang
- Total Aset
- Kekayaan Bersih

---

# Desktop Wireframe

Piutang

[________]

Cash

[________]

Rekening

[________]

Hutang

[________]

----------------------------------

Nilai Modal Gudang

Rp xxx

----------------------------------

Potensi Penjualan Gudang

Rp xxx

----------------------------------

Total Aset

Rp xxx

----------------------------------

Kekayaan Bersih

Rp xxx

----------------------------------

Simpan

----------------------------------

---

# Mobile Wireframe

Piutang

[________]

Cash

[________]

Rekening

[________]

Hutang

[________]

--------------------

Nilai Modal Gudang

Rp xxx

--------------------

Potensi Penjualan Gudang

Rp xxx

--------------------

Total Aset

Rp xxx

--------------------

Kekayaan Bersih

Rp xxx

--------------------

Simpan

--------------------

---

# UX Keuangan

Input:

Piutang

Cash

Rekening

Hutang

---

Ketika salah satu nilai berubah:

Nilai otomatis dihitung ulang.

---

Tidak perlu tombol Hitung.

---

# Card Summary

Card:

Nilai Modal Gudang

---

Card:

Potensi Penjualan Gudang

---

Card:

Total Aset

---

Card:

Kekayaan Bersih

---

# Responsive Rules

Desktop:

2 kolom.

---

Mobile:

1 kolom.

---

# Currency Format

Menggunakan:

Format Rupiah.

---

Contoh:

Rp 1.500.000

---

# Input Type

Semua input nominal menggunakan:

Currency Input.

---

Tidak menggunakan text biasa.



# 13. Authentication UI

Login menggunakan Supabase Auth.

---

Field:

Email

Password

---

Button:

Login

---

# Login Desktop Wireframe

--------------------------------

Logo

Nama Sistem

--------------------------------

Email

[____________]

Password

[____________]

--------------------------------

Login

--------------------------------

---

# Login Mobile Wireframe

Logo

Nama Sistem

------------------

Email

[________]

Password

[________]

------------------

Login

------------------

---

# UX Login

Jika berhasil:

Masuk ke Dashboard.

---

Jika gagal:

Tampilkan pesan:

Email atau password salah.

---

# 14. Desktop Layout

Desktop menggunakan:

Sidebar

+

Header

+

Content Area

---

# Desktop Wireframe

--------------------------------

Header

--------------------------------

Sidebar

Dashboard

Master

Transaksi

Laporan

Keuangan

--------------------------------

Content Area

--------------------------------

---

# 15. Mobile Layout

Mobile menggunakan:

Bottom Navigation

---

Menu:

Dashboard

Master

Transaksi

Laporan

Keuangan

---

# Mobile Wireframe

Content

Content

Content

-------------------

Dashboard

Master

Transaksi

Laporan

Keuangan

-------------------

---

# 16. Header

Header berisi:

Judul Halaman

+

Profile Menu

---

Profile Menu:

Logout

---

# 17. Modal

Digunakan untuk:

Tambah Outlet

Edit Outlet

Konfirmasi Hapus

Preview Nota

---

Desktop:

Popup.

---

Mobile:

Full Screen Modal.

---

# 18. Toast Notification

Success

Warna:

Hijau

---

Error

Warna:

Merah

---

Warning

Warna:

Orange

---

Info

Warna:

Blue

---

Contoh:

Data berhasil disimpan.

---

Stok tidak mencukupi.

---

Outlet belum tersedia.

---

Data gagal disimpan.

---

# 19. Confirmation Dialog

Digunakan sebelum:

Hapus Barang

Hapus Outlet

Hapus Pembelian

Logout

---

Pesan:

Apakah Anda yakin?

---

Button:

Ya

Batal

---

# 20. Empty State

# Barang

Belum ada barang.

---

# Outlet

Belum ada outlet.

---

# Penjualan

Belum ada transaksi.

---

# Loadingan

Belum ada data.

---

# Laporan

Belum ada data.

---

# 21. Loading State

Menggunakan:

Skeleton Loading.

---

Tidak menggunakan spinner penuh.

---

Contoh:

Card Dashboard

Loading...

---

Tabel

Loading...

---

# 22. Error State

Jika query gagal:

Tampilkan:

Terjadi kesalahan.

Silakan coba lagi.

---

Button:

Muat Ulang

---

# 23. Search UX

Autocomplete.

---

Tidak case sensitive.

---

Debounce:

300 ms.

---

Digunakan pada:

Barang

Outlet

---

# 24. Pagination

Versi pertama:

Tidak menggunakan pagination.

---

Menggunakan:

Infinite Scroll

atau

Load More.

---

# 25. Currency Format

Menggunakan format Rupiah.

---

Contoh:

Rp 1.500.000

---

Tanpa desimal.

---

# 26. Date Picker

Semua tanggal menggunakan:

Calendar Picker.

---

Tidak menggunakan input text biasa.

---

# 27. Icon System

Menggunakan:

Lucide React.

---

# 28. Component Standard

Card

Button

Input

Select

Combobox

Dialog

Sheet

Toast

Table

Badge

Skeleton

---

# 29. Typography

Font:

Inter

---

Heading:

Bold

---

Body:

Regular

---

# 30. Responsive Breakpoint

Mobile

< 768px

---

Tablet

768px - 1024px

---

Desktop

> 1024px

---

# 31. Future UI Enhancement

Dark Mode

---

PWA

---

Barcode Scanner

---

Multi User

---

Advanced Dashboard

---

Chart Analytics

---

# End of Document

03_UI_UX.md

Version 1.0

Status:

Completed
