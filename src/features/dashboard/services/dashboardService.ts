import { supabase } from '@/lib/supabase'
import type { DashboardData, LowStockItem, TopProductData } from '../types/dashboardType'

export const dashboardService = {
  getDashboardData: async (year?: string, month?: string): Promise<{ success: boolean; message: string; data: DashboardData | null }> => {
    try {
      // 1. Fetch Total Barang
      const { data: totalBarangData, error: totalBarangErr } = await supabase
        .from('view_total_barang')
        .select('total_barang')
        .single()
      if (totalBarangErr) throw totalBarangErr
      const totalBarang = Number(totalBarangData?.total_barang || 0)

      // 2. Fetch Penjualan Hari Ini
      const { data: penjualanHariIniData, error: penjualanHariIniErr } = await supabase
        .from('view_total_penjualan_hari_ini')
        .select('total_penjualan_hari_ini')
        .single()
      if (penjualanHariIniErr) throw penjualanHariIniErr
      const penjualanHariIni = Number(penjualanHariIniData?.total_penjualan_hari_ini || 0)

      // 3. Fetch Pengeluaran Hari Ini
      const { data: pengeluaranHariIniData, error: pengeluaranHariIniErr } = await supabase
        .from('view_total_pengeluaran_hari_ini')
        .select('total_pengeluaran_hari_ini')
        .single()
      if (pengeluaranHariIniErr) throw pengeluaranHariIniErr
      const pengeluaranHariIni = Number(pengeluaranHariIniData?.total_pengeluaran_hari_ini || 0)

      // 4. Fetch Nilai Modal Gudang (FIFO)
      const { data: fifoData, error: fifoErr } = await supabase
        .from('batch_fifo')
        .select('jumlah_sisa, harga_kulakan')
        .gt('jumlah_sisa', 0)
      if (fifoErr) throw fifoErr
      const nilaiModalGudang = (fifoData || []).reduce(
        (sum, item) => sum + Number(item.jumlah_sisa) * Number(item.harga_kulakan),
        0
      )

      // 5. Fetch Potensi Penjualan Gudang
      const { data: barangData, error: barangErr } = await supabase
        .from('master_barang')
        .select('stok_saat_ini, harga_jual')
      if (barangErr) throw barangErr
      const potensiPenjualan = (barangData || []).reduce(
        (sum, item) => sum + Number(item.stok_saat_ini) * Number(item.harga_jual),
        0
      )

      // 6. Fetch Keuangan (Piutang, Cash, Rekening, Hutang)
      const { data: keuanganData, error: keuanganErr } = await supabase
        .from('keuangan')
        .select('piutang, cash, rekening, hutang')
        .eq('id', '00000000-0000-0000-0000-000000000000')
        .maybeSingle()
      if (keuanganErr) throw keuanganErr

      const piutang = Number(keuanganData?.piutang || 0)
      const cash = Number(keuanganData?.cash || 0)
      const rekening = Number(keuanganData?.rekening || 0)
      const hutang = Number(keuanganData?.hutang || 0)

      // 7. Calculate Assets and Net Worth
      const totalAset = nilaiModalGudang + piutang + cash + rekening
      const kekayaanBersih = totalAset - hutang

      // 8. Fetch Low Stock Items (view_barang_stok_minimum)
      const { data: lowStockData, error: lowStockErr } = await supabase
        .from('view_barang_stok_minimum')
        .select('barang_id, nama_barang, stok_saat_ini, stok_minimum, harga_jual')
        .order('stok_saat_ini', { ascending: true })
      if (lowStockErr) throw lowStockErr

      const lowStockItems: LowStockItem[] = (lowStockData || []).map((item: any) => ({
        barang_id: item.barang_id,
        nama_barang: item.nama_barang,
        stok_saat_ini: Number(item.stok_saat_ini),
        stok_minimum: Number(item.stok_minimum),
        harga_jual: Number(item.harga_jual),
      }))

      // 9. Fetch and Aggregate Top 10 Product Sales for the selected Month/Year
      const now = new Date()
      const selectedYear = year || now.getFullYear().toString()
      const selectedMonth = month || String(now.getMonth() + 1).padStart(2, '0')

      const startDate = `${selectedYear}-${selectedMonth}-01`
      const lastDay = new Date(Number(selectedYear), Number(selectedMonth), 0).getDate()
      const endDate = `${selectedYear}-${selectedMonth}-${lastDay}`

      const { data: salesData, error: salesErr } = await supabase
        .from('penjualan')
        .select(`
          tanggal_transaksi,
          penjualan_items (
            jumlah,
            master_barang ( nama_barang )
          )
        `)
        .gte('tanggal_transaksi', startDate)
        .lte('tanggal_transaksi', endDate)

      if (salesErr) throw salesErr

      // Aggregate penjualan_items by product name on the client
      const itemMap: { [key: string]: number } = {}
      if (salesData) {
        salesData.forEach((sale) => {
          const items = Array.isArray(sale.penjualan_items)
            ? sale.penjualan_items
            : sale.penjualan_items
            ? [sale.penjualan_items]
            : []
            
          items.forEach((item: any) => {
            const name = item.master_barang?.nama_barang || 'Tidak Diketahui'
            const qty = Number(item.jumlah || 0)
            itemMap[name] = (itemMap[name] || 0) + qty
          })
        })
      }

      const chartData: TopProductData[] = Object.keys(itemMap)
        .map((name) => ({
          nama_barang: name,
          jumlah: itemMap[name]
        }))
        .sort((a, b) => b.jumlah - a.jumlah)
        .slice(0, 10)

      return {
        success: true,
        message: 'Dashboard data retrieved successfully.',
        data: {
          totalBarang,
          penjualanHariIni,
          pengeluaranHariIni,
          nilaiModalGudang,
          potensiPenjualan,
          totalAset,
          kekayaanBersih,
          lowStockItems,
          chartData
        }
      }
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Gagal mengambil data dashboard.',
        data: null
      }
    }
  }
}
