import { supabase } from '@/lib/supabase'

export const fifoService = {
  checkStock: async (barangId: string, jumlahJual: number): Promise<{ success: boolean; available: boolean; stock: number }> => {
    try {
      const { data, error } = await supabase
        .from('batch_fifo')
        .select('jumlah_sisa')
        .eq('barang_id', barangId)
        .gt('jumlah_sisa', 0)

      if (error) throw new Error(error.message)

      const totalStock = (data || []).reduce((sum, item) => sum + Number(item.jumlah_sisa), 0)
      return { success: true, available: totalStock >= jumlahJual, stock: totalStock }
    } catch (err: any) {
      return { success: false, available: false, stock: 0 }
    }
  },

  deductFIFO: async (
    barangId: string,
    jumlahJual: number,
    penjualanItemId: string
  ): Promise<{ 
    success: boolean; 
    message: string; 
    data: { 
      updatedBatches: { id: string; oldSisa: number; newSisa: number }[];
      insertedUsageIds: string[];
    } | null 
  }> => {
    const updatedBatches: { id: string; oldSisa: number; newSisa: number }[] = []
    const insertedUsageIds: string[] = []

    try {
      // 1. Ambil batch FIFO yang tersedia, diurutkan dari tanggal transaksi pembelian terlama
      // Pembelian items terhubung dengan pembelian(tanggal_transaksi)
      // Kita urutkan berdasarkan batch_fifo.created_at ASC
      const { data: batches, error: fetchError } = await supabase
        .from('batch_fifo')
        .select('*')
        .eq('barang_id', barangId)
        .gt('jumlah_sisa', 0)
        .order('created_at', { ascending: true })

      if (fetchError) throw new Error(fetchError.message)

      let remaining = jumlahJual
      
      for (const batch of (batches || [])) {
        if (remaining <= 0) break

        const currentSisa = Number(batch.jumlah_sisa)
        let amountToDeduct = 0
        let newSisa = 0

        if (currentSisa >= remaining) {
          amountToDeduct = remaining
          newSisa = currentSisa - remaining
          remaining = 0
        } else {
          amountToDeduct = currentSisa
          newSisa = 0
          remaining -= currentSisa
        }

        // Simpan perubahan ke DB (batch_fifo)
        const { error: updateError } = await supabase
          .from('batch_fifo')
          .update({ jumlah_sisa: newSisa })
          .eq('id', batch.id)

        if (updateError) throw new Error(updateError.message)
        updatedBatches.push({ id: batch.id, oldSisa: currentSisa, newSisa })

        // Simpan catatan ke batch_fifo_usage
        const { data: usage, error: usageError } = await supabase
          .from('batch_fifo_usage')
          .insert({
            batch_fifo_id: batch.id,
            penjualan_item_id: penjualanItemId,
            jumlah_digunakan: amountToDeduct
          })
          .select()
          .single()

        if (usageError) throw new Error(usageError.message)
        insertedUsageIds.push(usage.id)
      }

      if (remaining > 0) {
        throw new Error('Kalkulasi FIFO gagal: Sisa stok di batch FIFO tidak mencukupi.')
      }

      return {
        success: true,
        message: 'Pengurangan FIFO berhasil.',
        data: { updatedBatches, insertedUsageIds }
      }
    } catch (err: any) {
      // ROLLBACK MANUAL
      for (const usageId of insertedUsageIds) {
        await supabase.from('batch_fifo_usage').delete().eq('id', usageId)
      }
      for (const batch of updatedBatches) {
        await supabase.from('batch_fifo').update({ jumlah_sisa: batch.oldSisa }).eq('id', batch.id)
      }
      return { success: false, message: err.message || 'FIFO gagal diproses.', data: null }
    }
  }
}
