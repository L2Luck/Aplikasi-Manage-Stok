
# Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana

# 02_DATABASE.md

Version 1.0

---

# Table of Contents

1. Database Philosophy
2. Database Principles
3. Entity Relationship Overview
4. Table List
5. Relationship Overview
6. Primary Keys
7. Foreign Keys
8. Constraints
9. Indexing
10. FIFO Design
11. Database Views
12. Recommended Query Pattern

---

# 1. Database Philosophy

Database dirancang menggunakan prinsip:

Transaction-Based System.

Artinya:

Seluruh perhitungan bisnis berasal dari transaksi.

Master hanya digunakan sebagai referensi.

---

Tidak ada:

- Stok Awal
- Stok Akhir
- Margin
- Nilai Modal Gudang
- Total Aset

yang disimpan secara permanen apabila dapat dihitung ulang dari transaksi.

---

Keuntungan:

- Data lebih konsisten.
- Mudah dikembangkan.
- Mengurangi redundansi.
- Mengurangi risiko inkonsistensi.

---

# 2. Database Principles

## Single Source of Truth

Data hanya disimpan sekali.

---

Harga Kulakan:

Disimpan pada transaksi pembelian.

Tidak disimpan pada master barang.

---

Harga Jual:

Disimpan pada master barang.

Dan disalin ke transaksi penjualan saat transaksi dibuat.

---

Stok:

Tidak berasal dari input manual.

Tetapi berasal dari:

Total Pembelian

-

Total Penjualan

---

Nilai Modal Gudang:

Dihitung dari batch FIFO.

---

Total Aset:

Dihitung dari:

Nilai Modal Gudang

+

Piutang

+

Cash

+

Rekening

---

# 3. Entity Relationship Overview

Master Barang

↓

Pembelian

↓

Batch FIFO

↓

Penjualan

↓

Nota

---

Master Outlet

↓

Penjualan

↓

Loadingan

---

Pengeluaran

↓

Ringkasan Pengeluaran

---

Keuangan

↓

Total Aset

↓

Kekayaan Bersih

---

# 4. Table List

Versi pertama menggunakan tabel berikut:

1. profiles

2. master_barang

3. master_outlet

4. pembelian

5. pembelian_items

6. batch_fifo

7. penjualan

8. penjualan_items

9. pengeluaran

10. keuangan

11. nota_penjualan

---

# 5. Relationship Overview

master_barang

1

↓

∞

pembelian_items

---

master_barang

1

↓

∞

penjualan_items

---

master_barang

1

↓

∞

batch_fifo

---

master_outlet

1

↓

∞

penjualan

---

penjualan

1

↓

∞

penjualan_items

---

pembelian

1

↓

∞

pembelian_items

---

penjualan

1

↓

1

nota_penjualan

---

# 6. Primary Key

Seluruh tabel menggunakan:

UUID

yang dibuat otomatis oleh Supabase.

---

Contoh:

id UUID PRIMARY KEY

DEFAULT gen_random_uuid()

---

# 7. Timestamp Standard

Seluruh tabel memiliki:

created_at

updated_at

---

Format:

TIMESTAMPTZ

DEFAULT NOW()

---

# 8. Soft Delete

Versi pertama TIDAK menggunakan soft delete.

Penghapusan dilakukan secara langsung.

Namun tetap dibatasi oleh constraint dan aturan bisnis.

---

# 9. User Model

Karena hanya ada satu pengguna.

Tidak diperlukan:

- roles
- permissions
- user_management

---

Table profiles hanya digunakan untuk:

sinkronisasi dengan Supabase Auth.



# 10. Table Definitions

---

# 10.1 profiles

Digunakan untuk sinkronisasi dengan Supabase Auth.

Karena hanya ada satu pengguna, tabel ini sangat sederhana.

## Fields

| Field | Type | Nullable |
|---------|-----|---------|
| id | UUID | No |
| email | TEXT | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

---

Primary Key:

id

---

# 10.2 master_barang

Digunakan untuk menyimpan data barang.

Harga kulakan tidak disimpan di sini.

## Fields

| Field | Type | Nullable |
|---------|-----|---------|
| id | UUID | No |
| nama_barang | TEXT | No |
| harga_jual | NUMERIC(15,2) | No |
| stok_minimum | INTEGER | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

---

Primary Key:

id

---

Constraint:

nama_barang UNIQUE

---

# 10.3 master_outlet

## Fields

| Field | Type | Nullable |
|---------|-----|---------|
| id | UUID | No |
| nama_outlet | TEXT | No |
| nomor_telepon | TEXT | No |
| created_at | TIMESTAMPTZ | No |
| updated_at | TIMESTAMPTZ | No |

---

Primary Key:

id

---

Constraint:

nama_outlet UNIQUE

---

# 10.4 pembelian

Header transaksi pembelian.

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| tanggal_transaksi | DATE |
| created_at | TIMESTAMPTZ |
| updated_at | TIMESTAMPTZ |

---

Primary Key:

id

---

# 10.5 pembelian_items

Detail barang pembelian.

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| pembelian_id | UUID |
| barang_id | UUID |
| jumlah | INTEGER |
| harga_kulakan | NUMERIC(15,2) |
| harga_jual | NUMERIC(15,2) |
| total | NUMERIC(15,2) |
| created_at | TIMESTAMPTZ |
| updated_at | TIMESTAMPTZ |

---

Primary Key:

id

---

Foreign Key:

pembelian_id

→ pembelian(id)

---

barang_id

→ master_barang(id)

---

# 10.6 batch_fifo

Tabel terpenting dalam sistem.

Setiap pembelian menghasilkan batch FIFO baru.

Batch ini akan dikurangi ketika terjadi penjualan.

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| pembelian_item_id | UUID |
| barang_id | UUID |
| harga_kulakan | NUMERIC(15,2) |
| jumlah_awal | INTEGER |
| jumlah_sisa | INTEGER |
| created_at | TIMESTAMPTZ |

---

Primary Key:

id

---

Foreign Key:

pembelian_item_id

→ pembelian_items(id)

---

barang_id

→ master_barang(id)

---

Aturan:

jumlah_sisa <= jumlah_awal

---

Jika jumlah_sisa = 0

berarti batch telah habis digunakan.

---

# 10.7 penjualan

Header transaksi penjualan.

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| nomor_nota | TEXT |
| outlet_id | UUID |
| tanggal_transaksi | DATE |
| total_penjualan | NUMERIC(15,2) |
| created_at | TIMESTAMPTZ |

---

Primary Key:

id

---

Foreign Key:

outlet_id

→ master_outlet(id)

---

Constraint:

nomor_nota UNIQUE

---

# 10.8 penjualan_items

Detail barang yang dijual.

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| penjualan_id | UUID |
| barang_id | UUID |
| jumlah | INTEGER |
| harga_jual | NUMERIC(15,2) |
| total | NUMERIC(15,2) |
| created_at | TIMESTAMPTZ |

---

Primary Key:

id

---

Foreign Key:

penjualan_id

→ penjualan(id)

---

barang_id

→ master_barang(id)

---

# 10.9 pengeluaran

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| tanggal | DATE |
| kategori | TEXT |
| keterangan | TEXT |
| metode_pembayaran | TEXT |
| jumlah | NUMERIC(15,2) |
| created_at | TIMESTAMPTZ |

---

Primary Key:

id

---

Constraint:

metode_pembayaran hanya boleh:

- Cash
- Rekening

---

# 10.10 keuangan

Karena hanya satu pemilik.

Tidak perlu histori.

Hanya satu record aktif.

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| piutang | NUMERIC(15,2) |
| cash | NUMERIC(15,2) |
| rekening | NUMERIC(15,2) |
| hutang | NUMERIC(15,2) |
| updated_at | TIMESTAMPTZ |

---

Primary Key:

id

---

# 10.11 nota_penjualan

Riwayat nota.

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| penjualan_id | UUID |
| nomor_nota | TEXT |
| created_at | TIMESTAMPTZ |

---

Primary Key:

id

---

Foreign Key:

penjualan_id

→ penjualan(id)



# 11. Additional Tables

---

# 11.1 batch_fifo_usage

Tabel ini digunakan untuk mencatat batch FIFO mana yang digunakan oleh transaksi penjualan.

Tujuan:

- Mendukung metode FIFO.
- Mengetahui batch yang sudah digunakan.
- Mencegah edit pembelian yang sudah dipakai.
- Mencegah penghapusan pembelian yang sudah dipakai.

---

Contoh:

Batch A

100

Harga 10.000

---

Terjual:

60

---

Maka:

batch_fifo_usage

Batch A

Dipakai 60

---

Sisa batch:

40

---

## Fields

| Field | Type |
|---------|-----|
| id | UUID |
| batch_fifo_id | UUID |
| penjualan_item_id | UUID |
| jumlah_digunakan | INTEGER |
| created_at | TIMESTAMPTZ |

---

Primary Key:

id

---

Foreign Key:

batch_fifo_id

→ batch_fifo(id)

---

penjualan_item_id

→ penjualan_items(id)

---

# 12. Foreign Keys

master_barang

1

↓

∞

pembelian_items

---

master_barang

1

↓

∞

penjualan_items

---

master_barang

1

↓

∞

batch_fifo

---

pembelian

1

↓

∞

pembelian_items

---

master_outlet

1

↓

∞

penjualan

---

penjualan

1

↓

∞

penjualan_items

---

batch_fifo

1

↓

∞

batch_fifo_usage

---

penjualan_items

1

↓

∞

batch_fifo_usage

---

penjualan

1

↓

1

nota_penjualan

---

# 13. Delete Rules

# master_barang

Tidak boleh dihapus apabila:

- Memiliki stok.
- Memiliki pembelian.
- Memiliki penjualan.
- Memiliki batch FIFO.

Delete Action:

RESTRICT

---

# master_outlet

Tidak boleh dihapus apabila:

Memiliki transaksi penjualan.

Delete Action:

RESTRICT

---

# pembelian

Tidak boleh dihapus apabila:

Batch FIFO sudah digunakan.

Delete Action:

RESTRICT

---

# batch_fifo

Tidak boleh dihapus apabila:

Memiliki batch_fifo_usage.

Delete Action:

RESTRICT

---

# penjualan

Tidak boleh dihapus langsung.

Penghapusan transaksi penjualan tidak didukung pada versi pertama.

Delete Action:

RESTRICT

---

# 14. Update Rules

master_barang

ON UPDATE CASCADE

---

master_outlet

ON UPDATE CASCADE

---

pembelian

ON UPDATE CASCADE

---

penjualan

ON UPDATE CASCADE

---

# 15. Check Constraint

# master_barang

harga_jual > 0

stok_minimum >= 0

---

# pembelian_items

jumlah > 0

harga_kulakan > 0

harga_jual > 0

---

# batch_fifo

jumlah_awal > 0

jumlah_sisa >= 0

jumlah_sisa <= jumlah_awal

---

# penjualan_items

jumlah > 0

harga_jual > 0

---

# pengeluaran

jumlah > 0

---

piutang >= 0

cash >= 0

rekening >= 0

hutang >= 0

---

# metode_pembayaran

Hanya boleh:

Cash

atau

Rekening

---

# 16. Unique Constraint

master_barang

nama_barang UNIQUE

---

master_outlet

nama_outlet UNIQUE

---

penjualan

nomor_nota UNIQUE

---

# 17. Recommended Index

# master_barang

INDEX nama_barang

Digunakan untuk:

Autocomplete pencarian barang.

---

# master_outlet

INDEX nama_outlet

Digunakan untuk:

Autocomplete pencarian outlet.

---

# pembelian

INDEX tanggal_transaksi

---

# penjualan

INDEX tanggal_transaksi

---

# penjualan

INDEX outlet_id

Digunakan untuk loadingan.

---

# batch_fifo

INDEX barang_id

Digunakan untuk proses FIFO.

---

# batch_fifo

INDEX jumlah_sisa

Digunakan untuk mencari batch yang masih tersedia.

---

# batch_fifo_usage

INDEX batch_fifo_id

---

# batch_fifo_usage

INDEX penjualan_item_id

---

# 18. Enum Recommendation

Daripada menggunakan ENUM PostgreSQL.

Disarankan menggunakan TEXT dengan validasi aplikasi.

Karena:

- Lebih fleksibel.
- Mudah dikembangkan.
- Tidak perlu migrasi enum.

---

Metode Pembayaran:

Cash

Rekening

---

Kategori Pengeluaran:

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

# 19. UUID Standard

Semua tabel menggunakan:

UUID

DEFAULT gen_random_uuid()

---

Tidak menggunakan integer auto increment.

---

# 20. Timestamp Standard

Semua tabel menggunakan:

TIMESTAMPTZ

DEFAULT NOW()



# 21. Stok Strategy

Sistem menggunakan Hybrid Stock Strategy.

---

Source of Truth:

- pembelian
- pembelian_items
- penjualan
- penjualan_items
- batch_fifo
- batch_fifo_usage

---

Fast Access Field:

master_barang.stok_saat_ini

---

Tujuan:

- Mempercepat dashboard.
- Mempercepat validasi stok.
- Mempercepat pencarian barang.
- Mempermudah implementasi.

---

# 22. Perubahan Struktur master_barang

Field:

| Field | Type |
|---------|-----|
| id | UUID |
| nama_barang | TEXT |
| harga_jual | NUMERIC(15,2) |
| stok_saat_ini | INTEGER |
| stok_minimum | INTEGER |
| created_at | TIMESTAMPTZ |
| updated_at | TIMESTAMPTZ |

---

Constraint:

stok_saat_ini >= 0

stok_minimum >= 0

---

Default:

stok_saat_ini = 0

stok_minimum = 0

---

# 23. Algoritma Update Stok

## Pembelian

stok_saat_ini

=

stok_saat_ini

+

jumlah pembelian

---

## Penjualan

stok_saat_ini

=

stok_saat_ini

-

jumlah penjualan

---

Validasi:

stok_saat_ini tidak boleh negatif.

---

# 24. FIFO Engine

Batch FIFO diurutkan berdasarkan:

created_at ASC

atau

tanggal_transaksi ASC

---

Batch tertua akan digunakan terlebih dahulu.

---

# 25. Proses FIFO Saat Penjualan

Misalnya:

Batch A

100

Harga 10.000

---

Batch B

100

Harga 11.000

---

Batch C

100

Harga 12.000

---

Penjualan:

150

---

Langkah:

Ambil Batch A

100

Sisa kebutuhan:

50

---

Ambil Batch B

50

Sisa kebutuhan:

0

---

Update:

Batch A

jumlah_sisa = 0

---

Batch B

jumlah_sisa = 50

---

Batch C

jumlah_sisa = 100

---

Simpan:

batch_fifo_usage

---

# 26. Nilai Modal Gudang

Nilai Modal Gudang dihitung dari seluruh batch yang masih memiliki:

jumlah_sisa > 0

---

Rumus:

Σ

(jumlah_sisa × harga_kulakan)

---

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

Nilai ini tidak disimpan permanen.

Selalu dihitung dari batch FIFO.

---

# 27. Potensi Penjualan Gudang

Rumus:

stok_saat_ini

×

harga_jual

---

Contoh:

150

×

15.000

=

2.250.000

---

Total Potensi Penjualan Gudang

=

Σ seluruh barang

---

# 28. Total Aset

Rumus:

Nilai Modal Gudang

+

Piutang

+

Cash

+

Rekening

---

# 29. Kekayaan Bersih

Rumus:

Total Aset

-

Hutang

---

# 30. Edit Pembelian

Edit hanya diperbolehkan apabila:

batch_fifo_usage tidak ditemukan.

---

Jika batch sudah digunakan:

Edit ditolak.

---

Pesan:

"Transaksi pembelian ini tidak dapat diubah karena stoknya telah digunakan pada transaksi penjualan."

---

# 31. Hapus Pembelian

Penghapusan hanya diperbolehkan apabila:

batch_fifo_usage tidak ditemukan.

---

Jika batch telah digunakan:

Penghapusan ditolak.

---

# 32. Penghapusan Penjualan

Versi pertama:

Penghapusan penjualan tidak didukung.

---

Tujuan:

Menghindari rollback FIFO yang kompleks.

---

Jika terjadi kesalahan:

Gunakan transaksi koreksi pada versi mendatang.

---

# 33. ERD Summary

profiles

↓

master_barang

↓

pembelian

↓

pembelian_items

↓

batch_fifo

↓

batch_fifo_usage

↓

penjualan_items

↓

penjualan

↓

nota_penjualan

---

master_outlet

↓

penjualan

---

pengeluaran

---

keuangan



# 34. Database Views

Database Views digunakan untuk:

- Mempermudah query.
- Mempercepat pengembangan.
- Mengurangi kompleksitas frontend.
- Memudahkan AI Agent.

---

# 34.1 view_stok_gudang

Tujuan:

Menampilkan kondisi stok saat ini.

---

Kolom:

- barang_id
- nama_barang
- stok_saat_ini
- harga_jual
- potensi_penjualan

---

Rumus:

potensi_penjualan

=

stok_saat_ini

×

harga_jual

---

Digunakan oleh:

- Dashboard
- Halaman Stok Gudang

---

# 34.2 view_barang_stok_minimum

Tujuan:

Menampilkan barang yang stoknya menipis.

---

Filter:

stok_saat_ini <= stok_minimum

---

Digunakan oleh:

Dashboard.

---

# 34.3 view_total_penjualan_hari_ini

Tujuan:

Menampilkan total penjualan hari ini.

---

Rumus:

SUM(total_penjualan)

---

Filter:

tanggal_transaksi = CURRENT_DATE

---

Digunakan oleh:

Dashboard.

---

# 34.4 view_total_pengeluaran_hari_ini

Tujuan:

Menampilkan total pengeluaran hari ini.

---

Rumus:

SUM(jumlah)

---

Filter:

tanggal = CURRENT_DATE

---

Digunakan oleh:

Dashboard.

---

# 34.5 view_total_barang

Tujuan:

Menghitung jumlah barang.

---

Rumus:

COUNT(*)

---

Digunakan oleh:

Dashboard.

---

# 34.6 view_loadingan

Tujuan:

Membuat data loadingan.

---

Kolom:

- tanggal_transaksi
- outlet
- nama_barang
- jumlah

---

Digunakan oleh:

Menu Loadingan.

---

# 34.7 view_laporan_penjualan

Tujuan:

Mempermudah laporan.

---

Kolom:

- nomor_nota
- tanggal_transaksi
- outlet
- total_penjualan

---

Digunakan oleh:

Laporan Penjualan.

---

# 35. Dashboard Query

Informasi yang ditampilkan:

---

Total Barang

view_total_barang

---

Total Nilai Modal Gudang

Dihitung dari:

batch_fifo

---

Total Potensi Penjualan Gudang

view_stok_gudang

---

Penjualan Hari Ini

view_total_penjualan_hari_ini

---

Pengeluaran Hari Ini

view_total_pengeluaran_hari_ini

---

Barang Hampir Habis

view_barang_stok_minimum

---

Total Aset

keuangan

+

batch_fifo

---

Kekayaan Bersih

Total Aset

-

Hutang

---

# 36. Loadingan Query

Input:

Tanggal

Outlet

---

Proses:

Cari:

penjualan

↓

penjualan_items

↓

master_barang

---

Output:

Nama Barang

Jumlah

---

# 37. Laporan Penjualan Query

Input:

Tanggal Awal

Tanggal Akhir

---

Filter:

penjualan.tanggal_transaksi

BETWEEN

tanggal_awal

AND

tanggal_akhir

---

Output:

- Nomor Nota
- Tanggal
- Outlet
- Total

---

# 38. Trigger Recommendation

Versi pertama tidak wajib menggunakan trigger.

Disarankan seluruh proses dilakukan pada aplikasi.

---

Tujuan:

- Mempermudah debugging.
- Mempermudah AI Agent.
- Mempermudah maintenance.

---

# 39. Trigger Pembelian

Ketika pembelian berhasil:

Update:

master_barang.stok_saat_ini

+

jumlah pembelian

---

Tambah:

batch_fifo

---

Update:

harga_jual master_barang

---

# 40. Trigger Penjualan

Ketika penjualan berhasil:

Kurangi:

master_barang.stok_saat_ini

---

Update:

batch_fifo.jumlah_sisa

---

Tambah:

batch_fifo_usage

---

Generate:

nota_penjualan

---

# 41. Trigger Penghapusan Pembelian

Jika batch belum digunakan:

Kurangi:

stok_saat_ini

---

Hapus:

batch_fifo

---

Jika batch sudah digunakan:

Batalkan penghapusan.

---

# 42. Trigger Edit Pembelian

Jika batch belum digunakan:

Perbarui:

jumlah

harga_kulakan

harga_jual

stok

batch FIFO

---

Jika batch telah digunakan:

Batalkan perubahan.

---

# 43. Row Level Security

RLS tetap diaktifkan.

---

Karena sistem menggunakan Supabase Auth.

---

Policy:

Authenticated User

Can:

SELECT

INSERT

UPDATE

DELETE

---

Anon User

Tidak memiliki akses.

---

# 44. Backup Strategy

Backup utama:

Supabase.

---

Disarankan:

Melakukan export database secara berkala.

---

# 45. Scalability

Versi pertama ditujukan untuk:

Single User.

---

Jumlah transaksi:

Kecil hingga menengah.

---

Jumlah barang:

Ratusan hingga ribuan.

---

Jumlah outlet:

Ratusan.

---

Arsitektur masih cukup kuat untuk berkembang ke:

- Multi User.
- Multi Gudang.
- Supplier.
- Role Management.


# 46. SQL Implementation Principles

Versi pertama menggunakan:

Application Driven Business Logic.

Artinya:

Seluruh logika bisnis dilakukan pada aplikasi.

Database hanya bertugas:

- Menyimpan data.
- Menjaga integritas data.
- Menyediakan relasi.

---

Tidak menggunakan:

- Trigger PostgreSQL.
- Stored Procedure.
- Function yang kompleks.

---

# 47. UUID Standard

Semua tabel menggunakan:

UUID

DEFAULT gen_random_uuid()

---

# 48. Numeric Standard

Semua nilai uang menggunakan:

NUMERIC(15,2)

---

Contoh:

harga_jual

harga_kulakan

total

cash

rekening

hutang

piutang

---

# 49. Integer Standard

Digunakan untuk:

jumlah

stok

stok_minimum

jumlah_awal

jumlah_sisa

---

# 50. Text Standard

Digunakan untuk:

nama_barang

nama_outlet

nomor_nota

keterangan

kategori

metode_pembayaran

---

# 51. Date Standard

Tanggal transaksi menggunakan:

DATE

---

Tujuan:

Menghindari masalah timezone.

---

# 52. Timestamp Standard

created_at

updated_at

menggunakan:

TIMESTAMPTZ

DEFAULT NOW()

---

# 53. Recommended Index

master_barang

INDEX nama_barang

---

master_outlet

INDEX nama_outlet

---

batch_fifo

INDEX barang_id

INDEX jumlah_sisa

---

penjualan

INDEX tanggal_transaksi

INDEX outlet_id

---

pengeluaran

INDEX tanggal

---

# 54. Recommended Naming Convention

Gunakan:

snake_case

---

Contoh:

master_barang

stok_saat_ini

harga_kulakan

nomor_nota

---

Jangan menggunakan:

camelCase

PascalCase

---

# 55. Nullable Rules

Data penting tidak boleh NULL.

---

Contoh:

nama_barang

harga_jual

jumlah

harga_kulakan

nomor_nota

---

Data opsional boleh NULL.

---

Contoh:

nomor_telepon

keterangan

---

# 56. Delete Strategy

Versi pertama menggunakan:

Hard Delete

---

Tetapi dibatasi oleh validasi bisnis.

---

master_barang

Tidak boleh dihapus apabila:

- memiliki stok
- memiliki transaksi

---

master_outlet

Tidak boleh dihapus apabila:

- memiliki transaksi penjualan

---

batch_fifo

Tidak boleh dihapus apabila:

- sudah memiliki batch_fifo_usage

---

# 57. Update Strategy

Update hanya dilakukan pada data yang masih aman.

---

Batch FIFO yang sudah digunakan:

Tidak boleh diubah.

---

Batch FIFO yang belum digunakan:

Boleh diubah.

---

# 58. Transaction Strategy

Operasi berikut wajib bersifat atomik:

Pembelian

---

Langkah:

1. Simpan pembelian
2. Simpan pembelian_item
3. Tambah stok
4. Tambah batch_fifo

Jika salah satu gagal:

Rollback seluruh proses.

---

Penjualan

---

Langkah:

1. Simpan penjualan
2. Simpan penjualan_item
3. Kurangi stok
4. Proses FIFO
5. Simpan batch_fifo_usage
6. Simpan nota

Jika salah satu gagal:

Rollback seluruh proses.

---

# 59. Source of Truth

Harga Kulakan

Source:

pembelian_items

---

Harga Jual

Source:

master_barang

---

Stok

Source:

master_barang.stok_saat_ini

dengan backup rekonstruksi dari transaksi.

---

Nilai Modal Gudang

Source:

batch_fifo

---

Potensi Penjualan Gudang

Source:

master_barang

---

Total Aset

Source:

keuangan + batch_fifo

---

# End of 02_DATABASE.md Version 1.0

Status:

Completed
