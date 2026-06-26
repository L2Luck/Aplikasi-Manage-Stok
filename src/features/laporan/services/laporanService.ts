import { supabase } from '@/lib/supabase'

export interface SalesReportRow {
  penjualan_id: string
  nomor_nota: string
  tanggal_transaksi: string
  outlet: string
  total_penjualan: number
}

export interface LoadinganRow {
  tanggal_transaksi: string
  outlet_id: string
  outlet: string
  barang_id: string
  nama_barang: string
  jumlah: number
}

export const laporanService = {
  getSalesReport: async (
    startDate: string,
    endDate: string
  ): Promise<{ success: boolean; message: string; data: SalesReportRow[] | null }> => {
    try {
      const { data, error } = await supabase
        .from('view_laporan_penjualan')
        .select('*')
        .gte('tanggal_transaksi', startDate)
        .lte('tanggal_transaksi', endDate)
        .order('tanggal_transaksi', { ascending: false })
        .order('nomor_nota', { ascending: false })

      if (error) throw error
      return {
        success: true,
        message: 'Laporan penjualan berhasil diambil.',
        data: data as SalesReportRow[]
      }
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Gagal mengambil laporan penjualan.',
        data: null
      }
    }
  },

  getLoadingan: async (
    tanggal: string,
    outletId?: string
  ): Promise<{ success: boolean; message: string; data: LoadinganRow[] | null }> => {
    try {
      let query = supabase
        .from('view_loadingan')
        .select('*')
        .eq('tanggal_transaksi', tanggal)

      if (outletId && outletId !== 'all') {
        query = query.eq('outlet_id', outletId)
      }

      const { data, error } = await query
      if (error) throw error

      return {
        success: true,
        message: 'Laporan loadingan berhasil diambil.',
        data: data as LoadinganRow[]
      }
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Gagal mengambil laporan loadingan.',
        data: null
      }
    }
  }
}
