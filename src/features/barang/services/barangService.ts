import { supabase } from '@/lib/supabase'
import type { Barang, PurchaseHistoryItem } from '../types/barangType'

export const barangService = {
  getAll: async (searchQuery = ''): Promise<{ success: boolean; message: string; data: Barang[] | null }> => {
    try {
      let query = supabase.from('master_barang').select('*')
      
      if (searchQuery.trim() !== '') {
        query = query.ilike('nama_barang', `%${searchQuery}%`)
      }
      
      // Urutkan berdasarkan nama barang
      query = query.order('nama_barang', { ascending: true })
      
      const { data, error } = await query
      if (error) {
        return { success: false, message: error.message, data: null }
      }
      return { success: true, message: 'Data barang berhasil diambil.', data: data as Barang[] }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal mengambil data barang.', data: null }
    }
  },

  getPurchaseHistory: async (barangId: string): Promise<{ success: boolean; message: string; data: PurchaseHistoryItem[] | null }> => {
    try {
      // Ambil pembelian_items berserta relasi header pembelian dan batch_fifo
      const { data, error } = await supabase
        .from('pembelian_items')
        .select(`
          id,
          pembelian_id,
          jumlah,
          harga_kulakan,
          harga_jual,
          total,
          pembelian ( tanggal_transaksi ),
          batch_fifo ( id, jumlah_awal, jumlah_sisa )
        `)
        .eq('barang_id', barangId)
        
      if (error) {
        return { success: false, message: error.message, data: null }
      }

      // Map data ke PurchaseHistoryItem
      const history: PurchaseHistoryItem[] = (data || []).map((item: any) => {
        // Karena relasi batch_fifo bertipe array (one-to-many di level JSON client)
        const batch = Array.isArray(item.batch_fifo) ? item.batch_fifo[0] : item.batch_fifo
        const batchUsed = batch ? Number(batch.jumlah_sisa) < Number(batch.jumlah_awal) : false
        
        return {
          id: item.id,
          pembelian_id: item.pembelian_id,
          tanggal_transaksi: item.pembelian?.tanggal_transaksi || '',
          jumlah: item.jumlah,
          harga_kulakan: Number(item.harga_kulakan),
          harga_jual: Number(item.harga_jual),
          total: Number(item.total),
          batch_used: batchUsed
        }
      })

      // Urutkan tanggal transaksi terbaru ke terlama
      history.sort((a, b) => new Date(b.tanggal_transaksi).getTime() - new Date(a.tanggal_transaksi).getTime())

      return { success: true, message: 'Riwayat pembelian berhasil diambil.', data: history }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal mengambil riwayat pembelian.', data: null }
    }
  },

  delete: async (id: string): Promise<{ success: boolean; message: string; data: null }> => {
    try {
      // 1. Validasi Hapus: Barang tidak boleh memiliki stok
      const { data: barang, error: fetchError } = await supabase
        .from('master_barang')
        .select('stok_saat_ini')
        .eq('id', id)
        .single()

      if (fetchError) {
        return { success: false, message: fetchError.message, data: null }
      }

      if (barang && Number(barang.stok_saat_ini) > 0) {
        return { success: false, message: 'Barang tidak dapat dihapus karena masih memiliki stok di gudang.', data: null }
      }

      // 2. Validasi Hapus: Barang tidak boleh memiliki relasi transaksi pembelian
      const { count: purchaseCount, error: purchaseError } = await supabase
        .from('pembelian_items')
        .select('id', { count: 'exact', head: true })
        .eq('barang_id', id)

      if (purchaseError) {
        return { success: false, message: purchaseError.message, data: null }
      }

      if (purchaseCount && purchaseCount > 0) {
        return { success: false, message: 'Data tidak dapat dihapus karena masih digunakan (terikat transaksi pembelian).', data: null }
      }

      // 3. Validasi Hapus: Barang tidak boleh memiliki relasi transaksi penjualan
      const { count: salesCount, error: salesError } = await supabase
        .from('penjualan_items')
        .select('id', { count: 'exact', head: true })
        .eq('barang_id', id)

      if (salesError) {
        return { success: false, message: salesError.message, data: null }
      }

      if (salesCount && salesCount > 0) {
        return { success: false, message: 'Data tidak dapat dihapus karena masih digunakan (terikat transaksi penjualan).', data: null }
      }

      // Hapus data secara langsung
      const { error: deleteError } = await supabase
        .from('master_barang')
        .delete()
        .eq('id', id)

      if (deleteError) {
        return { success: false, message: 'Data tidak dapat dihapus karena masih digunakan.', data: null }
      }

      return { success: true, message: 'Barang berhasil dihapus.', data: null }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal menghapus barang.', data: null }
    }
  }
}
