# Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana

## Document Information

| Informasi | Keterangan |
|------------|------------|
| Nama Proyek | Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana |
| Jenis Sistem | Web Application |
| Platform | Web Responsive (Desktop & Mobile) |
| Target Pengguna | Pemilik Usaha |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Frontend | React + Vite + TypeScript |
| Styling | Tailwind CSS |
| Hosting | Vercel |
| Status | Requirement Specification |
| Versi | 1.0 |

---

# Version History

| Versi | Deskripsi |
|--------|-----------|
| 1.0 | Requirement awal berdasarkan seluruh diskusi |

---

# Table of Contents

1. Executive Summary
2. Business Goals
3. Scope
4. User Profile
5. Existing Business Process
6. Proposed Business Process
7. Business Rules
8. Functional Requirements
9. Non Functional Requirements
10. Workflow dan Algoritma
11. Validation Rules
12. Edge Cases
13. Future Enhancements
14. Appendix

---

# 1. Executive Summary

## 1.1 Latar Belakang

Saat ini pemilik usaha masih melakukan pencatatan secara manual menggunakan tabel bulanan.

Data yang dicatat meliputi:

- Nama barang
- Pembelian
- Penjualan harian
- Total penjualan bulanan
- Stok akhir

Selain itu pemilik juga melakukan pencatatan:

- Pengeluaran operasional
- Piutang
- Cash
- Rekening
- Hutang

Proses tersebut masih dilakukan secara manual sehingga:

- Membutuhkan waktu yang cukup lama.
- Berpotensi menimbulkan kesalahan perhitungan.
- Sulit melakukan pencarian data.
- Sulit mengetahui kondisi usaha secara cepat.
- Sulit mengetahui nilai stok yang tersedia.
- Sulit mengetahui total aset usaha.

---

## 1.2 Tujuan Sistem

Sistem ini dibangun untuk:

1. Mempermudah pencatatan pembelian barang.
2. Mempermudah pencatatan penjualan barang.
3. Menghitung stok secara otomatis.
4. Mengurangi kesalahan pencatatan.
5. Menghasilkan nota transaksi.
6. Menghasilkan laporan penjualan.
7. Membuat daftar loading pengiriman.
8. Memantau nilai persediaan.
9. Memantau kondisi keuangan sederhana.
10. Menampilkan kondisi usaha secara real-time.

---

## 1.3 Prinsip Pengembangan

Sistem dirancang berdasarkan prinsip:

- Sederhana.
- Cepat digunakan.
- Mudah dipahami.
- Mobile friendly.
- Responsif.
- Mengurangi input manual.
- Meminimalkan human error.
- Mempertahankan kebiasaan kerja pemilik.

---

# 2. Business Goals

Tujuan utama sistem adalah membantu pemilik usaha mengelola:

### Master Barang

Menyimpan daftar barang yang dijual.

---

### Master Outlet

Menyimpan daftar outlet pelanggan.

---

### Pembelian

Mencatat seluruh barang yang masuk.

---

### Penjualan

Mencatat seluruh barang yang keluar.

---

### Pengeluaran

Mencatat biaya operasional usaha.

---

### Stok Gudang

Menampilkan stok yang tersedia saat ini.

---

### Potensi Penjualan Gudang

Menampilkan potensi omzet apabila seluruh stok berhasil terjual.

---

### Monitoring Keuangan

Memantau:

- Piutang
- Cash
- Rekening
- Hutang
- Nilai Modal Gudang
- Total Aset
- Kekayaan Bersih

---

### Laporan

Menghasilkan:

- Laporan Penjualan
- Loadingan Pengiriman

---

### Nota

Menghasilkan:

- Nota Penjualan
- Nota Loadingan

---

# 3. Scope

## 3.1 In Scope

Sistem mencakup:

### Dashboard

Menampilkan ringkasan kondisi usaha.

---

### Master Barang

- Tambah barang
- Edit barang
- Hapus barang
- Cari barang

---

### Master Outlet

- Tambah outlet
- Edit outlet
- Hapus outlet
- Cari outlet

---

### Transaksi Pembelian

- Input pembelian
- Edit pembelian
- Hapus pembelian

---

### Transaksi Penjualan

- Input penjualan
- Cetak nota

---

### Pengeluaran

- Input pengeluaran
- Ringkasan harian
- Ringkasan mingguan
- Ringkasan bulanan

---

### Laporan

- Penjualan
- Loadingan

---

### Keuangan

- Piutang
- Cash
- Rekening
- Hutang
- Total aset
- Kekayaan bersih

---

## 3.2 Out of Scope

Versi pertama sistem tidak mencakup:

- Multi user.
- Multi role.
- Supplier.
- Akuntansi lengkap.
- Jurnal umum.
- Neraca.
- Laporan laba rugi.
- Barcode scanner.
- Manajemen hutang supplier.
- Integrasi WhatsApp.
- Multi gudang.
- Aplikasi Android native.

---

# 4. User Profile

## 4.1 Jenis Pengguna

Sistem hanya digunakan oleh satu pengguna:

### Pemilik Usaha

---

## 4.2 Karakteristik Pengguna

- Lebih terbiasa dengan pencatatan manual.
- Tidak membutuhkan sistem yang rumit.
- Mengutamakan kecepatan input.
- Lebih sering menggunakan HP dibanding komputer.
- Membutuhkan tampilan sederhana.

---

## 4.3 Kebutuhan Pengguna

Pengguna membutuhkan:

- Input yang cepat.
- Navigasi sederhana.
- Sedikit menu.
- Sedikit klik.
- Tampilan yang mudah dibaca.
- Perhitungan otomatis.
- Laporan yang mudah dicetak.

---

## 4.4 Struktur Menu

Sistem hanya memiliki lima menu utama:

1. Dashboard
2. Master
3. Transaksi
4. Laporan
5. Keuangan

Tujuan penyederhanaan ini adalah agar sistem tetap mudah digunakan dan tidak membingungkan pengguna.

# 5. Existing Business Process

## 5.1 Kondisi Saat Ini

Sebelum sistem dibuat, seluruh pencatatan dilakukan secara manual.

Pemilik usaha mencatat:

- Pembelian barang.
- Penjualan harian.
- Pengeluaran operasional.
- Piutang.
- Cash.
- Rekening.
- Hutang.

Pencatatan dilakukan menggunakan tabel sederhana.

Permasalahan utama:

- Perhitungan stok masih manual.
- Sulit mengetahui jumlah stok yang tersedia.
- Sulit mencari riwayat transaksi.
- Sulit mengetahui total aset.
- Sulit mengetahui potensi penjualan dari seluruh stok.
- Risiko kesalahan pencatatan cukup tinggi.

---

# 6. Proposed Business Process

## 6.1 Prinsip Sistem

Seluruh perhitungan berasal dari transaksi.

Master hanya berfungsi sebagai data referensi.

Tidak ada input stok awal atau stok akhir secara manual.

Seluruh stok dihitung otomatis berdasarkan transaksi.

---

## 6.2 Alur Pembelian

Pembelian dilakukan ketika barang masuk.

Flow:

Pembelian

↓

Input transaksi pembelian

↓

Barang baru?

↓

Ya

↓

Buat Master Barang

↓

Simpan transaksi pembelian

↓

Tambah stok

↓

Selesai

---

Barang sudah ada?

↓

Ya

↓

Simpan transaksi pembelian

↓

Tambah stok

↓

Selesai

---

## 6.3 Alur Penjualan

Penjualan dilakukan berdasarkan outlet.

Flow:

Input penjualan

↓

Pilih outlet

↓

Pilih barang

↓

Harga jual otomatis muncul

↓

Input jumlah

↓

Validasi stok

↓

Stok cukup?

↓

Ya

↓

Kurangi stok

↓

Simpan transaksi

↓

Generate nota

↓

Tampilkan preview nota

↓

Cetak atau tutup

---

## 6.4 Alur Pengeluaran

Input pengeluaran

↓

Simpan transaksi

↓

Masuk ringkasan harian

↓

Masuk ringkasan mingguan

↓

Masuk ringkasan bulanan

---

## 6.5 Alur Loadingan

Pilih tanggal

↓

Pilih outlet

↓

Ambil transaksi penjualan outlet tersebut

↓

Tampilkan daftar barang

↓

Cetak loadingan

---

## 6.6 Alur Monitoring Keuangan

Input:

- Piutang
- Cash
- Rekening
- Hutang

↓

Sistem menghitung:

- Nilai Modal Gudang
- Total Aset
- Kekayaan Bersih

↓

Tampilkan hasil

---

# 7. Business Rules

# 7.1 General Rules

Sistem hanya digunakan oleh satu pengguna.

Tidak ada multi user.

Tidak ada role.

Tidak ada approval.

---

Semua ID dibuat otomatis oleh sistem.

Pengguna tidak pernah mengisi ID secara manual.

---

Seluruh tanggal menggunakan Date Picker.

Tanggal transaksi boleh diisi mundur.

Tanggal transaksi tidak harus sama dengan tanggal input.

---

# 7.2 Menu Rules

Menu utama sistem terdiri dari:

1. Dashboard
2. Master
3. Transaksi
4. Laporan
5. Keuangan

Tidak ada menu tambahan lain pada versi pertama.

---

# 7.3 Master Barang Rules

Master Barang hanya menyimpan:

- Nama Barang
- Harga Jual

Harga kulakan tidak disimpan pada master.

Margin tidak disimpan pada master.

Satuan tidak digunakan.

Status aktif tidak digunakan.

---

Setiap barang yang ada di Master harus memiliki riwayat pembelian.

Barang tidak boleh dibuat tanpa transaksi pembelian.

---

Tambah Barang akan mengarahkan pengguna ke Transaksi Pembelian.

---

Edit Barang tidak langsung mengubah master.

Sistem harus menampilkan riwayat pembelian barang tersebut.

Pengguna memilih transaksi pembelian yang ingin diperbaiki.

---

Hapus Barang hanya diperbolehkan apabila:

- Tidak memiliki stok.
- Tidak memiliki transaksi.

---

# 7.4 Master Outlet Rules

Master Outlet terdiri dari:

- Nama Outlet
- Nomor Telepon

Alamat tidak digunakan.

---

Outlet harus dibuat terlebih dahulu sebelum digunakan pada transaksi penjualan.

---

Jika outlet belum tersedia:

Tampilkan pesan:

"Outlet belum tersedia, silakan tambahkan terlebih dahulu."

---

# 7.5 Pembelian Rules

Setiap pembelian akan:

- Menambah stok.
- Menambah riwayat pembelian.
- Menjadi batch FIFO baru.

---

Harga kulakan disimpan pada transaksi pembelian.

Harga jual dapat diperbarui saat pembelian.

Harga jual terbaru akan menggantikan harga jual pada master.

---

# 7.6 Penjualan Rules

Satu transaksi penjualan dapat berisi banyak barang.

---

Harga jual muncul otomatis ketika barang dipilih.

---

Nama barang menggunakan autocomplete.

---

Stok harus divalidasi sebelum transaksi disimpan.

---

Jika stok tidak mencukupi:

Transaksi tidak boleh disimpan.

Pesan:

"Stok tidak mencukupi."

---

Setelah transaksi berhasil:

- Stok berkurang.
- Nota dibuat otomatis.
- Preview nota ditampilkan.

---

# 7.7 Pengeluaran Rules

Kategori:

- BBM
- Gaji
- Listrik
- Air
- Internet
- Operasional
- Transportasi
- Perawatan Kendaraan
- Administrasi
- Lain-lain

---

Metode pembayaran:

- Cash
- Rekening

---

Pengeluaran tidak memiliki menu laporan khusus.

Ringkasannya cukup ditampilkan pada halaman transaksi.

---

# 7.8 Laporan Rules

Menu laporan hanya terdiri dari:

1. Laporan Penjualan
2. Loadingan

---

Laporan Penjualan menggunakan filter:

- Tanggal Awal
- Tanggal Akhir

---

Loadingan menggunakan filter:

- Tanggal
- Outlet

---

Isi loadingan diambil dari transaksi penjualan outlet tersebut.

---

# 7.9 Stok Rules

Tidak ada:

- Stok Awal
- Stok Akhir

yang disimpan secara manual.

---

Stok selalu dihitung otomatis.

Stok Saat Ini = Total Pembelian - Total Penjualan

---

# 7.10 Nota Rules

Setelah transaksi penjualan selesai:

Sistem harus:

1. Membuat nomor nota otomatis.
2. Menampilkan preview nota.
3. Menyediakan tombol cetak.
4. Menyimpan riwayat nota.

---

# 7.11 Keuangan Rules

Input manual:

- Piutang
- Cash
- Rekening
- Hutang

---

Nilai Modal Gudang dihitung otomatis.

---

Total Potensi Penjualan Gudang dihitung otomatis.

---

Total Aset dihitung otomatis.

---

Kekayaan Bersih dihitung otomatis.

---

# 7.12 Dashboard Rules

Dashboard hanya menampilkan informasi.

Dashboard tidak digunakan untuk input data.

Informasi yang ditampilkan:

- Total Barang
- Total Nilai Modal Gudang
- Total Potensi Penjualan Gudang
- Penjualan Hari Ini
- Pengeluaran Hari Ini
- Total Aset
- Kekayaan Bersih
- Barang dengan stok menipis
- Grafik penjualan

# 8. Functional Requirements

# 8.1 Authentication

Sistem menggunakan Supabase Auth.

Fitur:

- Login
- Logout

Karena sistem hanya digunakan oleh satu pemilik usaha, fitur berikut tidak diperlukan:

- Register
- Multi User
- Role Management
- Approval User

---

# 8.2 Dashboard

Dashboard merupakan halaman utama setelah login.

Dashboard hanya berfungsi sebagai halaman informasi.

Dashboard tidak digunakan untuk input data.

Informasi yang ditampilkan:

- Total Barang
- Total Nilai Modal Gudang
- Total Potensi Penjualan Gudang
- Penjualan Hari Ini
- Pengeluaran Hari Ini
- Total Aset
- Kekayaan Bersih
- Barang stok menipis
- Grafik penjualan

---

# 8.3 Master

Master terdiri dari:

## Barang

Kolom:

- Nama Barang
- Harga Jual
- Stok Saat Ini

Aksi:

- Tambah
- Edit
- Hapus
- Cari

---

Tambah Barang

Ketika tombol Tambah Barang ditekan:

Sistem mengarahkan pengguna ke Transaksi Pembelian.

Karena barang baru harus berasal dari pembelian.

---

Edit Barang

Edit Barang tidak langsung mengubah master.

Sistem menampilkan seluruh riwayat pembelian barang tersebut.

Pengguna memilih transaksi pembelian yang ingin diubah.

---

Hapus Barang

Barang hanya dapat dihapus apabila:

- Tidak memiliki stok.
- Tidak memiliki transaksi.

---

## Outlet

Kolom:

- Nama Outlet
- Nomor Telepon

Aksi:

- Tambah
- Edit
- Hapus
- Cari

---

# 8.4 Transaksi

Menu transaksi terdiri dari:

- Pembelian
- Penjualan
- Pengeluaran

---

# 8.4.1 Pembelian

Field:

- Tanggal Transaksi
- Nama Barang
- Harga Kulakan
- Harga Jual
- Jumlah

---

Behavior

Jika barang belum ada:

- Buat Master Barang.
- Simpan transaksi pembelian.
- Tambahkan stok.

---

Jika barang sudah ada:

- Simpan transaksi pembelian.
- Tambahkan stok.
- Update harga jual apabila berubah.

---

# 8.4.2 Penjualan

Field:

- Tanggal Transaksi
- Outlet
- Daftar Barang

Setiap barang memiliki:

- Nama Barang
- Jumlah
- Harga Jual
- Total

---

Behavior

Harga jual otomatis muncul ketika barang dipilih.

---

Satu transaksi dapat berisi banyak barang.

---

Nama barang menggunakan autocomplete.

---

Outlet menggunakan dropdown pilihan.

---

Jika outlet tidak tersedia:

Tampilkan pesan:

"Outlet belum tersedia, silakan tambahkan terlebih dahulu."

---

Ketika transaksi disimpan:

- Validasi stok.
- Kurangi stok.
- Terapkan FIFO.
- Simpan transaksi.
- Generate nota.
- Tampilkan preview nota.

---

# 8.4.3 Pengeluaran

Field:

- Tanggal
- Kategori
- Keterangan
- Metode Pembayaran
- Jumlah

---

Ringkasan yang ditampilkan:

- Total Hari Ini
- Total Minggu Ini
- Total Bulan Ini

---

# 8.5 Laporan

Laporan hanya terdiri dari:

## Laporan Penjualan

Filter:

- Tanggal Awal
- Tanggal Akhir

Output:

- Daftar transaksi
- Total penjualan

Fitur:

- Print
- Export PDF

---

## Loadingan

Filter:

- Tanggal
- Outlet

Output:

- Nama Barang
- Jumlah

Fitur:

- Print
- Export PDF

---

# 8.6 Keuangan

Input manual:

- Piutang
- Cash
- Rekening
- Hutang

Output otomatis:

- Nilai Modal Gudang
- Potensi Penjualan Gudang
- Total Aset
- Kekayaan Bersih

---

# 8.7 Nota

Setelah transaksi penjualan selesai:

Sistem membuat:

- Nomor nota otomatis.
- Preview nota.
- Tombol cetak.

Nota tetap tersimpan sehingga dapat dicetak kembali.

---

# 9. Non Functional Requirements

# 9.1 Platform

Sistem berbasis web.

Harus berjalan dengan baik pada:

- Android
- iPhone
- Tablet
- Desktop
- Laptop

---

# 9.2 Responsive Design

Menggunakan konsep Mobile First.

Tampilan harus nyaman digunakan pada layar kecil.

---

# 9.3 User Experience

Prinsip utama:

- Sederhana.
- Cepat.
- Mudah dipahami.
- Sedikit klik.
- Sedikit input manual.

---

# 9.4 Performance

Target:

- Halaman terbuka dengan cepat.
- Query ringan.
- Tidak membutuhkan spesifikasi tinggi.

---

# 9.5 Browser Support

Minimal mendukung:

- Google Chrome
- Microsoft Edge

---

# 9.6 Database

Menggunakan:

Supabase PostgreSQL

---

# 9.7 Hosting

Menggunakan:

Vercel

---

# 9.8 Source Code

Menggunakan:

React + Vite + TypeScript

---

# 9.9 Styling

Menggunakan:

Tailwind CSS

---

# 9.10 Security

Login menggunakan Supabase Auth.

Pengguna yang belum login tidak dapat mengakses halaman utama.

---

# 9.11 Backup

Seluruh data disimpan pada Supabase.

Tidak menggunakan Local Storage sebagai penyimpanan utama.

---

# 9.12 Maintainability

Struktur project harus sederhana.

Mudah dipahami.

Mudah dikembangkan di masa depan.


# 10. Workflow dan Algoritma

# 10.1 Workflow Pembelian

Flow:

Input Pembelian

↓

Barang sudah ada?

↓

Tidak

↓

Buat Master Barang

↓

Simpan transaksi pembelian

↓

Tambah stok

↓

Buat batch FIFO

↓

Selesai

---

Barang sudah ada?

↓

Ya

↓

Simpan transaksi pembelian

↓

Tambah stok

↓

Buat batch FIFO baru

↓

Update harga jual jika berubah

↓

Selesai

---

# 10.2 Algoritma Pembelian

Input:

- Barang
- Harga Kulakan
- Harga Jual
- Jumlah

Proses:

1. Simpan transaksi pembelian.
2. Tambahkan stok saat ini.
3. Buat batch FIFO baru.

Rumus:

Stok Baru

=

Stok Lama

+

Jumlah Pembelian

---

# 10.3 Workflow Penjualan

Input Penjualan

↓

Pilih Outlet

↓

Tambah Barang

↓

Harga Jual otomatis

↓

Input jumlah

↓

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

Simpan transaksi

↓

Generate nota

↓

Preview nota

↓

Cetak atau tutup

---

# 10.4 Algoritma Penjualan

Input:

- Outlet
- Barang
- Jumlah

Proses:

1. Cek stok.
2. Jika stok tidak cukup, transaksi dibatalkan.
3. Jika stok cukup, lakukan pengurangan stok.
4. Terapkan metode FIFO.
5. Simpan transaksi.
6. Generate nota.

Rumus:

Stok Baru

=

Stok Lama

-

Jumlah Penjualan

---

# 10.5 Algoritma FIFO

Setiap pembelian membentuk satu batch.

Contoh:

Batch A

100 barang

Harga 10.000

---

Batch B

100 barang

Harga 11.000

---

Batch C

100 barang

Harga 12.000

---

Penjualan:

150 barang

---

FIFO:

Ambil dari batch A

100 barang habis

---

Sisa:

50 barang

Ambil dari batch B

---

Batch B tersisa:

50 barang

---

Batch C tidak berubah.

---

Sisa batch:

Batch B

50 barang

Harga 11.000

---

Batch C

100 barang

Harga 12.000

---

# 10.6 Algoritma Nilai Modal Gudang

Nilai Modal Gudang dihitung menggunakan sisa batch FIFO.

Contoh:

Batch B

50 × 11.000

=

550.000

---

Batch C

100 × 12.000

=

1.200.000

---

Nilai Modal Gudang

=

1.750.000

---

Nilai ini dihitung otomatis oleh sistem.

Tidak diinput manual.

---

# 10.7 Algoritma Potensi Penjualan Gudang

Potensi Penjualan Gudang dihitung menggunakan:

Stok Saat Ini

×

Harga Jual

---

Contoh:

Stok

150

Harga Jual

15.000

---

Potensi Penjualan

=

2.250.000

---

Total Potensi Penjualan Gudang merupakan jumlah seluruh potensi penjualan dari seluruh barang.

---

# 10.8 Algoritma Total Aset

Input Manual:

- Piutang
- Cash
- Rekening

---

Input Otomatis:

- Nilai Modal Gudang

---

Rumus:

Total Aset

=

Nilai Modal Gudang

+

Piutang

+

Cash

+

Rekening

---

# 10.9 Algoritma Kekayaan Bersih

Input:

Total Aset

Hutang

---

Rumus:

Kekayaan Bersih

=

Total Aset

-

Hutang

---

# 10.10 Algoritma Dashboard

Penjualan Hari Ini

=

Jumlah transaksi penjualan pada tanggal hari ini

---

Pengeluaran Hari Ini

=

Jumlah transaksi pengeluaran pada tanggal hari ini

---

Total Barang

=

Jumlah master barang

---

Barang Stok Menipis

=

Barang dengan stok <= batas minimum

---

# 10.11 Algoritma Loadingan

Input:

Tanggal

Outlet

---

Proses:

Cari seluruh transaksi penjualan outlet tersebut pada tanggal yang dipilih.

---

Output:

Daftar Barang

Jumlah

---

Loadingan digunakan sebagai acuan pengiriman.

---

# 10.12 Algoritma Laporan Penjualan

Input:

Tanggal Awal

Tanggal Akhir

---

Proses:

Ambil seluruh transaksi penjualan pada rentang tanggal tersebut.

---

Output:

- Daftar transaksi.
- Total penjualan.

---

# 10.13 Algoritma Nota

Setelah transaksi penjualan berhasil:

Sistem:

1. Membuat nomor nota otomatis.
2. Menyimpan data nota.
3. Menampilkan preview.
4. Menyediakan tombol cetak.

---

Nomor nota harus unik.

---

# 10.14 Algoritma Edit Pembelian

Ketika pengguna memilih Edit Barang:

Sistem tidak langsung mengubah Master Barang.

---

Sistem menampilkan seluruh riwayat pembelian barang tersebut.

---

Pengguna memilih transaksi pembelian yang ingin diubah.

---

Perubahan dilakukan pada transaksi pembelian.

---

# 10.15 Aturan Edit Pembelian

Jika batch pembelian belum pernah digunakan pada penjualan:

Edit diperbolehkan.

---

Jika batch pembelian sudah digunakan sebagian atau seluruhnya pada FIFO:

Edit tidak diperbolehkan.

---

Pesan:

"Transaksi pembelian ini tidak dapat diubah karena stoknya telah digunakan pada transaksi penjualan."

---

# 10.16 Aturan Hapus Pembelian

Jika batch pembelian belum pernah digunakan:

Hapus diperbolehkan.

---

Jika batch pembelian sudah pernah digunakan pada FIFO:

Hapus tidak diperbolehkan.

---

Pesan:

"Transaksi pembelian ini tidak dapat dihapus karena stoknya telah digunakan pada transaksi penjualan."

---

# 10.17 Workflow Edit Pembelian

Pilih Barang

↓

Tampilkan Riwayat Pembelian

↓

Pilih Transaksi Pembelian

↓

Batch sudah digunakan?

↓

Ya

↓

Tolak edit

↓

Tampilkan pesan

---

Tidak

↓

Edit diperbolehkan

↓

Simpan perubahan

---

# 10.18 Workflow Hapus Pembelian

Pilih Barang

↓

Tampilkan Riwayat Pembelian

↓

Pilih Transaksi Pembelian

↓

Batch sudah digunakan?

↓

Ya

↓

Tolak penghapusan

↓

Tampilkan pesan

---

Tidak

↓

Hapus batch

↓

Update stok

↓

Selesai


# 11. Validation Rules

# 11.1 Login Validation

Email wajib diisi.

Password wajib diisi.

---

Jika email atau password salah:

Tampilkan pesan:

"Email atau password salah."

---

Pengguna yang belum login tidak dapat mengakses halaman utama.

---

# 11.2 Master Barang Validation

Nama Barang wajib diisi.

Harga Jual wajib diisi.

Harga Jual harus lebih besar dari nol.

---

Nama barang tidak boleh kosong.

---

Nama barang tidak boleh duplikat.

---

Jika nama barang sudah ada:

Tampilkan pesan:

"Barang sudah tersedia."

---

# 11.3 Master Outlet Validation

Nama Outlet wajib diisi.

Nomor Telepon wajib diisi.

---

Nama outlet tidak boleh duplikat.

---

Jika outlet sudah tersedia:

Tampilkan pesan:

"Outlet sudah tersedia."

---

# 11.4 Pembelian Validation

Tanggal wajib diisi.

Nama Barang wajib diisi.

Harga Kulakan wajib diisi.

Harga Jual wajib diisi.

Jumlah wajib diisi.

---

Jumlah pembelian harus lebih besar dari nol.

---

Harga Kulakan harus lebih besar dari nol.

---

Harga Jual harus lebih besar dari nol.

---

Jika ada data yang kosong:

Tampilkan pesan:

"Lengkapi seluruh data pembelian."

---

# 11.5 Penjualan Validation

Tanggal wajib diisi.

Outlet wajib dipilih.

Minimal harus ada satu barang.

---

Jumlah barang harus lebih besar dari nol.

---

Jika outlet belum tersedia:

Tampilkan pesan:

"Outlet belum tersedia, silakan tambahkan terlebih dahulu."

---

# 11.6 Stok Validation

Sebelum transaksi penjualan disimpan:

Sistem wajib memeriksa stok.

---

Jika stok mencukupi:

Transaksi dapat diproses.

---

Jika stok tidak mencukupi:

Batalkan transaksi.

Tampilkan pesan:

"Stok tidak mencukupi."

---

# 11.7 Pengeluaran Validation

Tanggal wajib diisi.

Kategori wajib diisi.

Jumlah wajib diisi.

---

Jumlah harus lebih besar dari nol.

---

Jika data belum lengkap:

Tampilkan pesan:

"Lengkapi seluruh data pengeluaran."

---

# 11.8 Keuangan Validation

Piutang tidak boleh negatif.

Cash tidak boleh negatif.

Rekening tidak boleh negatif.

Hutang tidak boleh negatif.

---

Jika terdapat angka negatif:

Tampilkan pesan:

"Nilai tidak boleh negatif."

---

# 11.9 Delete Validation

Data tidak boleh dihapus apabila masih memiliki relasi.

---

Master Barang tidak dapat dihapus apabila:

- Masih memiliki stok.
- Masih memiliki transaksi pembelian.
- Masih memiliki transaksi penjualan.

---

Master Outlet tidak dapat dihapus apabila:

Masih memiliki transaksi penjualan.

---

Pesan:

"Data tidak dapat dihapus karena masih digunakan."

---

# 11.10 FIFO Validation

Batch yang sudah digunakan pada penjualan tidak boleh:

- Diedit.
- Dihapus.

---

Pesan:

"Transaksi pembelian ini tidak dapat diubah karena stoknya telah digunakan pada transaksi penjualan."

---

# 12. Edge Cases

# 12.1 Barang Baru Tanpa Pembelian

Kasus:

Pengguna ingin menambah barang secara langsung.

---

Solusi:

Tambah Barang akan diarahkan ke Transaksi Pembelian.

Barang tidak boleh dibuat tanpa stok awal hasil pembelian.

---

# 12.2 Harga Kulakan Berubah

Kasus:

Harga beli barang berubah setiap pembelian.

---

Solusi:

Harga kulakan tidak disimpan pada Master Barang.

Harga kulakan hanya disimpan pada transaksi pembelian.

---

# 12.3 Harga Jual Berubah

Kasus:

Harga jual berubah.

---

Solusi:

Harga jual pada Master Barang diperbarui berdasarkan transaksi pembelian terakhir.

---

# 12.4 Penjualan Melebihi Stok

Kasus:

Stok 5.

Penjualan 10.

---

Solusi:

Transaksi ditolak.

Pesan:

"Stok tidak mencukupi."

---

# 12.5 Outlet Belum Ada

Kasus:

Outlet belum terdaftar.

---

Solusi:

Penjualan tidak dapat dilakukan.

Pengguna diminta menambahkan outlet terlebih dahulu.

---

# 12.6 Hapus Barang yang Masih Memiliki Stok

Kasus:

Barang masih tersedia.

---

Solusi:

Penghapusan ditolak.

---

# 12.7 Hapus Outlet yang Memiliki Transaksi

Kasus:

Outlet pernah melakukan transaksi.

---

Solusi:

Penghapusan ditolak.

---

# 12.8 Edit Pembelian Setelah Dipakai FIFO

Kasus:

Batch pembelian sudah digunakan pada penjualan.

---

Solusi:

Edit tidak diperbolehkan.

---

# 12.9 Hapus Pembelian Setelah Dipakai FIFO

Kasus:

Batch pembelian sudah digunakan pada penjualan.

---

Solusi:

Penghapusan tidak diperbolehkan.

---

# 12.10 Penjualan Tanggal Mundur

Kasus:

Pemilik sakit sehingga baru menginput transaksi beberapa hari kemudian.

---

Solusi:

Tanggal transaksi boleh lebih lama dari tanggal input.

---

# 12.11 Barang Habis

Kasus:

Stok menjadi nol.

---

Solusi:

Barang tetap tampil pada Master Barang.

Tidak dihapus otomatis.

---

# 12.12 Harga Kulakan Berbeda-Beda

Kasus:

Setiap pembelian memiliki harga yang berbeda.

---

Solusi:

Nilai Modal Gudang dihitung menggunakan metode FIFO berdasarkan sisa batch yang masih tersedia.

---

# 12.13 Nomor Nota Duplikat

Kasus:

Terjadi konflik nomor nota.

---

Solusi:

Nomor nota harus dihasilkan otomatis oleh sistem dan dijamin unik.

---

# 12.14 Refresh Browser Saat Input

Kasus:

Pengguna tidak sengaja me-refresh halaman.

---

Solusi:

Data yang belum disimpan dianggap batal.

Hanya data yang berhasil disimpan yang dianggap valid.

---

# 12.15 Koneksi Internet Terputus

Kasus:

Internet terputus saat menyimpan data.

---

Solusi:

Tampilkan pesan gagal.

Transaksi tidak boleh tersimpan sebagian.

Simpan seluruh data secara atomik.


# 13. Future Enhancement

Bagian ini berisi fitur yang tidak termasuk pada versi pertama sistem, tetapi dapat dipertimbangkan pada versi berikutnya.

---

# 13.1 Stock Adjustment

Menambahkan fitur koreksi stok.

Tujuan:

Memperbaiki kesalahan stok tanpa mengubah histori transaksi.

---

Contoh:

Stok sistem:

100

Stok fisik:

98

---

Adjustment:

-2

---

Keuntungan:

Tidak merusak histori FIFO.

---

# 13.2 Supplier

Menambahkan Master Supplier.

Data:

- Nama Supplier
- Nomor Telepon
- Alamat

---

Tujuan:

Melacak asal pembelian barang.

---

# 13.3 Multi User

Menambahkan beberapa pengguna.

Contoh:

- Pemilik
- Admin
- Gudang

---

# 13.4 Role Management

Membatasi hak akses pengguna.

Contoh:

Admin hanya dapat:

- Input transaksi

Pemilik dapat:

- Mengakses seluruh menu

---

# 13.5 Multi Gudang

Mendukung lebih dari satu lokasi gudang.

---

# 13.6 Barcode

Mendukung:

- Barcode Scanner
- QR Code

---

Tujuan:

Mempercepat pencarian barang.

---

# 13.7 Export Excel

Mendukung ekspor:

- Laporan Penjualan
- Loadingan

ke format Excel.

---

# 13.8 Grafik dan Dashboard Lanjutan

Menambahkan:

- Grafik Penjualan Bulanan
- Grafik Pengeluaran
- Grafik Pertumbuhan Aset

---

# 13.9 WhatsApp Integration

Mengirim:

- Nota
- Loadingan

melalui WhatsApp.

---

# 13.10 Laporan Keuangan Lengkap

Menambahkan:

- Laporan Laba Rugi
- Neraca
- Jurnal Umum

---

# 13.11 Backup Manual

Menambahkan:

- Backup Database
- Restore Database

---

# 13.12 Progressive Web App

Mengubah aplikasi menjadi PWA.

Tujuan:

Memberikan pengalaman seperti aplikasi Android.

---

# 14. Appendix

# 14.1 Istilah

---

## Barang

Produk yang dijual oleh usaha.

---

## Outlet

Pelanggan atau toko yang membeli barang.

---

## Batch

Sekelompok stok yang berasal dari satu transaksi pembelian.

---

## FIFO

First In First Out.

Metode pengeluaran stok berdasarkan urutan pembelian paling lama.

---

## Stok Saat Ini

Jumlah barang yang tersedia saat ini.

---

## Harga Kulakan

Harga beli barang.

Harga ini hanya disimpan pada transaksi pembelian.

---

## Harga Jual

Harga yang digunakan pada transaksi penjualan.

Harga ini disimpan pada Master Barang.

---

## Nilai Modal Gudang

Nilai modal seluruh stok yang masih tersisa.

Dihitung menggunakan metode FIFO.

---

## Potensi Penjualan Gudang

Potensi omzet apabila seluruh stok berhasil terjual.

Rumus:

Stok Saat Ini

×

Harga Jual

---

## Piutang

Uang yang masih harus diterima dari pihak lain.

---

## Cash

Uang tunai yang dimiliki usaha.

---

## Rekening

Saldo yang tersimpan di bank.

---

## Hutang

Kewajiban yang harus dibayarkan.

---

## Total Aset

Rumus:

Nilai Modal Gudang

+

Piutang

+

Cash

+

Rekening

---

## Kekayaan Bersih

Rumus:

Total Aset

-

Hutang

---

## Loadingan

Daftar barang yang akan dikirim kepada outlet.

Data diambil dari transaksi penjualan.

---

## Nota

Bukti transaksi penjualan.

---

# 14.2 Design Principles

Seluruh sistem dibangun berdasarkan prinsip:

- Sederhana.
- Mobile First.
- Mudah digunakan.
- Minim klik.
- Minim input manual.
- Human Error Prevention.
- Berbasis transaksi.
- Tidak menyimpan data yang dapat dihitung ulang.
- Mempertahankan kebiasaan kerja pemilik usaha.

---

# 14.3 Architectural Principles

Master Data hanya digunakan sebagai data referensi.

Perhitungan bisnis berasal dari transaksi.

Seluruh stok dihitung otomatis.

Seluruh nilai modal dihitung otomatis menggunakan FIFO.

Tidak ada stok awal dan stok akhir yang diinput manual.

Tidak ada edit transaksi yang merusak histori FIFO.

Tidak ada multi user pada versi pertama.

---

# End of Document

01_SPEC.md

Version 1.0

Status:

Completed

Prepared For:

Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana

Technology Stack:

- React
- Vite
- TypeScript
- Tailwind CSS
- Supabase
- Supabase Auth
- Vercel
