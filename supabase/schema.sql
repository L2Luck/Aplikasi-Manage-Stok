-- SQL Schema for Sistem Manajemen Stok, Penjualan, Distribusi, dan Monitoring Keuangan Sederhana
-- Target: Supabase PostgreSQL

-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================================================
-- 1. TABLES
-- =========================================================================

-- Profiles (Linked to Supabase Auth Users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY, -- Will references auth.users(id)
    email TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Master Barang
CREATE TABLE IF NOT EXISTS public.master_barang (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_barang TEXT UNIQUE NOT NULL,
    harga_jual NUMERIC(15,2) NOT NULL CHECK (harga_jual > 0),
    stok_saat_ini INTEGER NOT NULL DEFAULT 0 CHECK (stok_saat_ini >= 0),
    stok_minimum INTEGER NOT NULL DEFAULT 0 CHECK (stok_minimum >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Master Outlet
CREATE TABLE IF NOT EXISTS public.master_outlet (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_outlet TEXT UNIQUE NOT NULL,
    nomor_telepon TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Pembelian (Header)
CREATE TABLE IF NOT EXISTS public.pembelian (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tanggal_transaksi DATE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Pembelian Items (Detail)
CREATE TABLE IF NOT EXISTS public.pembelian_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pembelian_id UUID NOT NULL REFERENCES public.pembelian(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    barang_id UUID NOT NULL REFERENCES public.master_barang(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    jumlah INTEGER NOT NULL CHECK (jumlah > 0),
    harga_kulakan NUMERIC(15,2) NOT NULL CHECK (harga_kulakan > 0),
    harga_jual NUMERIC(15,2) NOT NULL CHECK (harga_jual > 0),
    total NUMERIC(15,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Batch FIFO
CREATE TABLE IF NOT EXISTS public.batch_fifo (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pembelian_item_id UUID NOT NULL REFERENCES public.pembelian_items(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    barang_id UUID NOT NULL REFERENCES public.master_barang(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    harga_kulakan NUMERIC(15,2) NOT NULL CHECK (harga_kulakan > 0),
    jumlah_awal INTEGER NOT NULL CHECK (jumlah_awal > 0),
    jumlah_sisa INTEGER NOT NULL CHECK (jumlah_sisa >= 0 AND jumlah_sisa <= jumlah_awal),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Penjualan (Header)
CREATE TABLE IF NOT EXISTS public.penjualan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nomor_nota TEXT UNIQUE NOT NULL,
    outlet_id UUID NOT NULL REFERENCES public.master_outlet(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    tanggal_transaksi DATE NOT NULL,
    total_penjualan NUMERIC(15,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Penjualan Items (Detail)
CREATE TABLE IF NOT EXISTS public.penjualan_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    penjualan_id UUID NOT NULL REFERENCES public.penjualan(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    barang_id UUID NOT NULL REFERENCES public.master_barang(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    jumlah INTEGER NOT NULL CHECK (jumlah > 0),
    harga_jual NUMERIC(15,2) NOT NULL CHECK (harga_jual > 0),
    total NUMERIC(15,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Batch FIFO Usage
CREATE TABLE IF NOT EXISTS public.batch_fifo_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_fifo_id UUID NOT NULL REFERENCES public.batch_fifo(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    penjualan_item_id UUID NOT NULL REFERENCES public.penjualan_items(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    jumlah_digunakan INTEGER NOT NULL CHECK (jumlah_digunakan > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Pengeluaran
CREATE TABLE IF NOT EXISTS public.pengeluaran (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tanggal DATE NOT NULL,
    kategori TEXT NOT NULL,
    keterangan TEXT,
    metode_pembayaran TEXT NOT NULL CHECK (metode_pembayaran IN ('Cash', 'Rekening')),
    jumlah NUMERIC(15,2) NOT NULL CHECK (jumlah > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Keuangan (Single row for active tracking)
CREATE TABLE IF NOT EXISTS public.keuangan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    piutang NUMERIC(15,2) NOT NULL DEFAULT 0 CHECK (piutang >= 0),
    cash NUMERIC(15,2) NOT NULL DEFAULT 0 CHECK (cash >= 0),
    rekening NUMERIC(15,2) NOT NULL DEFAULT 0 CHECK (rekening >= 0),
    hutang NUMERIC(15,2) NOT NULL DEFAULT 0 CHECK (hutang >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Nota Penjualan (History reference)
CREATE TABLE IF NOT EXISTS public.nota_penjualan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    penjualan_id UUID NOT NULL REFERENCES public.penjualan(id) ON UPDATE CASCADE ON DELETE RESTRICT,
    nomor_nota TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================================
-- 2. VIEWS
-- =========================================================================

-- view_stok_gudang
CREATE OR REPLACE VIEW public.view_stok_gudang AS
SELECT 
    id AS barang_id,
    nama_barang,
    stok_saat_ini,
    harga_jual,
    (stok_saat_ini * harga_jual) AS potensi_penjualan
FROM public.master_barang;

-- view_barang_stok_minimum
CREATE OR REPLACE VIEW public.view_barang_stok_minimum AS
SELECT 
    id AS barang_id,
    nama_barang,
    stok_saat_ini,
    stok_minimum,
    harga_jual
FROM public.master_barang
WHERE stok_saat_ini <= stok_minimum;

-- view_total_penjualan_hari_ini
CREATE OR REPLACE VIEW public.view_total_penjualan_hari_ini AS
SELECT 
    COALESCE(SUM(total_penjualan), 0) AS total_penjualan_hari_ini
FROM public.penjualan
WHERE tanggal_transaksi = CURRENT_DATE;

-- view_total_pengeluaran_hari_ini
CREATE OR REPLACE VIEW public.view_total_pengeluaran_hari_ini AS
SELECT 
    COALESCE(SUM(jumlah), 0) AS total_pengeluaran_hari_ini
FROM public.pengeluaran
WHERE tanggal = CURRENT_DATE;

-- view_total_barang
CREATE OR REPLACE VIEW public.view_total_barang AS
SELECT 
    COUNT(*) AS total_barang
FROM public.master_barang;

-- view_loadingan
CREATE OR REPLACE VIEW public.view_loadingan AS
SELECT 
    p.tanggal_transaksi,
    p.outlet_id,
    o.nama_outlet AS outlet,
    pi.barang_id,
    b.nama_barang,
    SUM(pi.jumlah) AS jumlah
FROM public.penjualan p
JOIN public.master_outlet o ON p.outlet_id = o.id
JOIN public.penjualan_items pi ON p.id = pi.penjualan_id
JOIN public.master_barang b ON pi.barang_id = b.id
GROUP BY p.tanggal_transaksi, p.outlet_id, o.nama_outlet, pi.barang_id, b.nama_barang;

-- view_laporan_penjualan
CREATE OR REPLACE VIEW public.view_laporan_penjualan AS
SELECT 
    p.id AS penjualan_id,
    p.nomor_nota,
    p.tanggal_transaksi,
    o.nama_outlet AS outlet,
    p.total_penjualan
FROM public.penjualan p
JOIN public.master_outlet o ON p.outlet_id = o.id;

-- =========================================================================
-- 3. INDEXES
-- =========================================================================

CREATE INDEX IF NOT EXISTS idx_barang_nama ON public.master_barang (nama_barang);
CREATE INDEX IF NOT EXISTS idx_outlet_nama ON public.master_outlet (nama_outlet);
CREATE INDEX IF NOT EXISTS idx_pembelian_tgl ON public.pembelian (tanggal_transaksi);
CREATE INDEX IF NOT EXISTS idx_penjualan_tgl ON public.penjualan (tanggal_transaksi);
CREATE INDEX IF NOT EXISTS idx_penjualan_outlet ON public.penjualan (outlet_id);
CREATE INDEX IF NOT EXISTS idx_batch_fifo_barang ON public.batch_fifo (barang_id);
CREATE INDEX IF NOT EXISTS idx_batch_fifo_sisa ON public.batch_fifo (jumlah_sisa);
CREATE INDEX IF NOT EXISTS idx_batch_usage_batch ON public.batch_fifo_usage (batch_fifo_id);
CREATE INDEX IF NOT EXISTS idx_batch_usage_item ON public.batch_fifo_usage (penjualan_item_id);
CREATE INDEX IF NOT EXISTS idx_pengeluaran_tgl ON public.pengeluaran (tanggal);

-- =========================================================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.master_barang ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.master_outlet ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pembelian ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pembelian_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batch_fifo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.penjualan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.penjualan_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.batch_fifo_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pengeluaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.keuangan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nota_penjualan ENABLE ROW LEVEL SECURITY;

-- Helper to apply RLS policy for single-user system
-- Allows all operations for authenticated users, denies for anonymous users.
DO $$
DECLARE
    t text;
    tables_list text[] := ARRAY[
        'profiles', 'master_barang', 'master_outlet', 'pembelian', 'pembelian_items',
        'batch_fifo', 'penjualan', 'penjualan_items', 'batch_fifo_usage',
        'pengeluaran', 'keuangan', 'nota_penjualan'
    ];
BEGIN
    FOREACH t IN ARRAY tables_list LOOP
        EXECUTE format('DROP POLICY IF EXISTS "Auth all access" ON public.%I', t);
        EXECUTE format('CREATE POLICY "Auth all access" ON public.%I FOR ALL TO authenticated USING (true) WITH CHECK (true)', t);
    END LOOP;
END $$;

-- =========================================================================
-- 5. PROFILE SYNC TRIGGER FROM AUTH.USERS
-- =========================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email)
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if trigger exists and drop/recreate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =========================================================================
-- 6. INITIAL SEED DATA
-- =========================================================================

-- Seed default financial tracking record (only one row is ever active)
INSERT INTO public.keuangan (id, piutang, cash, rekening, hutang)
VALUES ('00000000-0000-0000-0000-000000000000', 0, 0, 0, 0)
ON CONFLICT DO NOTHING;
