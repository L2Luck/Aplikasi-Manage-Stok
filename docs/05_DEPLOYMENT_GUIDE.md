
# Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana

# 05_DEPLOYMENT_GUIDE.md

Version 1.0

---

# Table of Contents

1. Software Requirements
2. Install Tools
3. Create Project
4. Install Dependencies
5. Supabase Setup
6. Environment Variables
7. Run Project
8. GitHub
9. Vercel
10. Production

---

# 1. Software Requirements

Minimal:

Windows 10

---

Recommended:

Windows 11

---

RAM:

8 GB

---

Recommended:

16 GB

---

Browser:

Google Chrome

Microsoft Edge

---

# 2. Install Node.js

Download:

https://nodejs.org

---

Gunakan:

LTS Version

---

Cek instalasi:

node -v

---

npm -v

---

# 3. Install Visual Studio Code

Download:

https://code.visualstudio.com

---

# 4. Install Git

Download:

https://git-scm.com

---

Cek:

git --version

---

# 5. Create Project

Buka terminal.

---

Masuk ke folder project.

---

Jalankan:

npm create vite@latest

---

Nama project:

stok-management

---

Framework:

React

---

Variant:

TypeScript

---

Masuk ke folder:

cd stok-management

---

# 6. Install Dependencies

Install dependency utama.

---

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

# 7. Jalankan Project

npm install

---

npm run dev

---

Default:

http://localhost:5173

---

# 8. Struktur Folder

src

---

features

---

components

---

contexts

---

layouts

---

routes

---

lib

---

utils

---

constants

---

# 9. Setup Supabase

Buka:

https://supabase.com

---

Buat akun.

---

Create Project.

---

Isi:

Project Name

Password

Region

---

Tunggu hingga selesai.

---

# 10. Ambil API

Masuk:

Project Settings

↓

API

---

Ambil:

Project URL

Anon Key

---

# 11. Environment Variable

Buat file:

.env

---

Isi:

VITE_SUPABASE_URL

VITE_SUPABASE_ANON_KEY

---

Jangan hardcode key.

---

# 12. Buat Supabase Client

File:

lib/supabase.ts

---

Seluruh service menggunakan client ini.

---

Tidak membuat client kedua.

---

# 13. Jalankan Project

npm run dev

---

Pastikan:

Tidak ada error.

---

# 14. Git Init

git init

---

git add .

---

git commit -m "Initial commit"



# 15. Supabase Project Setup

Buka:

https://supabase.com

---

Login.

---

Create New Project.

---

Isi:

Organization

---

Project Name

stok-management

---

Database Password

Buat password yang kuat.

---

Region

Pilih region terdekat.

Contoh:

Singapore

---

Tunggu proses provisioning selesai.

---

# 16. Create Database Tables

Masuk:

SQL Editor

↓

New Query

---

Eksekusi SQL schema dari:

02_DATABASE.md

---

Pastikan seluruh tabel berhasil dibuat.

---

Verifikasi:

Table Editor

---

Harus terdapat:

profiles

master_barang

master_outlet

pembelian

pembelian_items

batch_fifo

batch_fifo_usage

penjualan

penjualan_items

pengeluaran

keuangan

nota_penjualan

---

# 17. Enable Authentication

Masuk:

Authentication

↓

Providers

---

Gunakan:

Email

---

Aktifkan:

Enable Email Provider

---

Tidak perlu:

Google

GitHub

Discord

Facebook

---

# 18. Create First User

Masuk:

Authentication

↓

Users

↓

Add User

---

Isi:

Email

Password

---

User ini adalah pemilik usaha.

---

# 19. Row Level Security

Aktifkan RLS.

---

Seluruh tabel:

Enable Row Level Security.

---

# 20. Policy

Authenticated User

Dapat:

SELECT

INSERT

UPDATE

DELETE

---

Anon User

Tidak memiliki akses.

---

# 21. Create .env

Isi:

VITE_SUPABASE_URL

---

VITE_SUPABASE_ANON_KEY

---

Jangan commit file .env.

---

# 22. Create .gitignore

Tambahkan:

node_modules

---

dist

---

.env

---

.env.local

---

# 23. GitHub Repository

Masuk:

https://github.com

---

New Repository

---

Nama:

stok-management

---

Private Repository

Disarankan.

---

# 24. Push Project

git init

---

git add .

---

git commit -m "Initial commit"

---

git branch -M main

---

git remote add origin

---

git push -u origin main

---

# 25. Atomic Commit Strategy

Gunakan commit kecil.

---

Contoh:

Master Barang selesai

↓

Commit

---

Master Outlet selesai

↓

Commit

---

Pembelian selesai

↓

Commit

---

FIFO selesai

↓

Commit

---

Penjualan selesai

↓

Commit

---

Dan seterusnya.

---

# 26. Recommended Commit Message

feat: master barang

---

feat: master outlet

---

feat: pembelian

---

feat: fifo engine

---

feat: penjualan

---

feat: dashboard

---

fix: validation stok

---

fix: loading nota

---

refactor: penjualan service

---

# 27. Build Project

Jalankan:

npm run build

---

Pastikan tidak ada error.

---

Folder hasil:

dist

---

# 28. Local Production Test

Jalankan:

npm run preview

---

Pastikan seluruh fitur berjalan normal.

---

# 29. Vercel Setup

Buka:

https://vercel.com

---

Login menggunakan GitHub.

---

Import Repository.

---

Pilih:

stok-management

---

# 30. Environment Variable di Vercel

Tambahkan:

VITE_SUPABASE_URL

---

VITE_SUPABASE_ANON_KEY

---

Harus sama dengan file .env lokal.

---

# 31. Deploy

Klik:

Deploy

---

Tunggu proses selesai.

---

Vercel akan menghasilkan URL.

Contoh:

https://stok-management.vercel.app

---

# 32. Production Testing

Test:

Login

---

Master Barang

---

Master Outlet

---

Pembelian

---

FIFO

---

Penjualan

---

Nota

---

Pengeluaran

---

Dashboard

---

Laporan

---

Loadingan

---

Keuangan

---

PDF

---

Print

---

Responsive

---

# 33. Update Aplikasi

Edit kode.

---

git add .

---

git commit

---

git push

---

Vercel akan deploy otomatis.

---

Tidak perlu deploy manual.



# 34. Branch Strategy

Branch Utama

main

---

Branch Development

develop

---

Branch Fitur

feature/master-barang

feature/master-outlet

feature/pembelian

feature/fifo

feature/penjualan

feature/dashboard

feature/laporan

feature/keuangan

---

# 35. Backup Strategy

Backup utama:

Supabase.

---

Disarankan melakukan:

Export Database secara berkala.

---

Frekuensi:

Mingguan.

---

Backup tambahan:

GitHub Repository.

---

# 36. Recovery Strategy

Jika aplikasi rusak:

Rollback ke commit sebelumnya.

---

Jika database rusak:

Restore backup Supabase.

---

Jika deployment gagal:

Rollback deployment Vercel.

---

# 37. Monitoring

Periksa secara berkala:

GitHub.

---

Supabase.

---

Vercel.

---

Pastikan:

Tidak ada error.

---

# 38. Maintenance

Lakukan:

Bug Fix.

---

Update dependency.

---

Backup database.

---

Testing.

---

Secara berkala.

---

# 39. Upgrade Dependency

Disarankan:

3 sampai 6 bulan sekali.

---

Jangan update dependency setiap hari.

---

Tujuan:

Mengurangi risiko incompatibility.

---

# 40. Domain Custom

Opsional.

---

Domain dapat dibeli sendiri.

---

Contoh:

tokoberkah.com

---

hubungkan ke Vercel.

---

# 41. SSL

SSL otomatis dari Vercel.

---

Tidak memerlukan konfigurasi tambahan.

---

# 42. Production Ready Definition

Aplikasi dianggap Production Ready apabila:

Login berjalan.

---

CRUD Barang berjalan.

---

CRUD Outlet berjalan.

---

Pembelian berjalan.

---

FIFO berjalan.

---

Penjualan berjalan.

---

Nota berjalan.

---

Pengeluaran berjalan.

---

Dashboard berjalan.

---

Laporan Penjualan berjalan.

---

Loadingan berjalan.

---

Keuangan berjalan.

---

PDF berjalan.

---

Print berjalan.

---

Responsive berjalan.

---

Tidak ada error console.

---

Build berhasil.

---

Deployment berhasil.

---

# 43. Production Checklist

Authentication

☐ Login

☐ Logout

---

Master Barang

☐ Tambah

☐ Edit

☐ Hapus

☐ Search

---

Master Outlet

☐ Tambah

☐ Edit

☐ Hapus

☐ Search

---

Pembelian

☐ Tambah

☐ Edit

☐ Hapus

---

FIFO

☐ Batch

☐ batch_fifo_usage

☐ Validasi stok

---

Penjualan

☐ Multi item

☐ Validasi stok

☐ Nota

☐ Preview

---

Pengeluaran

☐ Input

☐ Ringkasan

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

☐ Modal Gudang

☐ Potensi Penjualan

☐ Total Aset

☐ Kekayaan Bersih

---

Print

☐ Nota

☐ Loadingan

☐ Laporan

---

PDF

☐ Nota

☐ Loadingan

☐ Laporan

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

---

# 44. Future Upgrade

Stock Adjustment

---

Retur Penjualan

---

Supplier

---

Multi User

---

Role Management

---

Barcode Scanner

---

PWA

---

WhatsApp Integration

---

Export Excel

---

Dashboard Analytics

---

Laporan Keuangan Lengkap

---

# 45. Long Term Philosophy

Project ini dibangun berdasarkan prinsip:

Simple First.

---

Mobile First.

---

Human Error Prevention.

---

Minimize Input.

---

Minimize Click.

---

Transaction Based System.

---

Feature Based Architecture.

---

Atomic Commit Strategy.

---

Single User System.

---

Maintainability Over Complexity.

---

# End of Document

05_DEPLOYMENT_GUIDE.md

Version 1.0

Status:

Completed
