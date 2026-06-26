import { supabase } from '@/lib/supabase'
import { fifoService } from '@/features/fifo/services/fifoService'

export interface PenjualanItemInput {
  barang_id: string
  jumlah: number
  harga_jual: number
}

export interface PenjualanInput {
  tanggal_transaksi: string
  outlet_id: string
  items: PenjualanItemInput[]
}

export const penjualanService = {
  create: async (input: PenjualanInput): Promise<{ success: boolean; message: string; data: any }> => {
    let createdPenjualanId: string | null = null
    const insertedItemIds: string[] = []
    let insertedNotaId: string | null = null
    
    // Untuk rollback FIFO jika gagal di tengah-tengah
    const fifoDeductions: { 
      barangId: string;
      deductionData: { 
        updatedBatches: { id: string; oldSisa: number; newSisa: number }[];
        insertedUsageIds: string[];
      }
    }[] = []

    // Untuk rollback stok master barang
    const stockUpdates: { barangId: string; amountAdded: number }[] = []

    try {
      // 1. Validasi Input
      if (!input.items || input.items.length === 0) {
        return { success: false, message: 'Minimal harus ada satu barang yang dijual.', data: null }
      }

      // 2. Validasi Stok awal sebelum melakukan penulisan apa pun
      for (const item of input.items) {
        const { data: barang, error: fetchBarangError } = await supabase
          .from('master_barang')
          .select('stok_saat_ini, nama_barang')
          .eq('id', item.barang_id)
          .single()

        if (fetchBarangError) throw new Error(fetchBarangError.message)
        
        if (!barang || Number(barang.stok_saat_ini) < item.jumlah) {
          return {
            success: false,
            message: `Stok tidak mencukupi untuk barang "${barang?.nama_barang || 'Tidak Dikenal'}". Stok tersedia: ${barang?.stok_saat_ini || 0}.`,
            data: null
          }
        }

        // Cek juga ketersediaan di batch FIFO
        const fifoCheck = await fifoService.checkStock(item.barang_id, item.jumlah)
        if (!fifoCheck.success || !fifoCheck.available) {
          return {
            success: false,
            message: `Stok di batch FIFO tidak mencukupi untuk barang "${barang?.nama_barang || 'Tidak Dikenal'}" (tersisa ${fifoCheck.stock}).`,
            data: null
          }
        }
      }

      // 3. Generate nomor nota otomatis (INV-YYYYMMDD-XXXX)
      const cleanDateStr = input.tanggal_transaksi.replace(/-/g, '') // "2026-06-25" -> "20260625"
      const prefix = `INV-${cleanDateStr}-`

      // Cari nomor nota terakhir pada tanggal tersebut
      const { data: latestSales, error: searchError } = await supabase
        .from('penjualan')
        .select('nomor_nota')
        .like('nomor_nota', `${prefix}%`)
        .order('nomor_nota', { ascending: false })
        .limit(1)

      if (searchError) throw new Error(searchError.message)

      let counter = 1
      if (latestSales && latestSales.length > 0) {
        const lastNota = latestSales[0].nomor_nota
        const parts = lastNota.split('-')
        const lastCounter = parseInt(parts[parts.length - 1], 10)
        if (!isNaN(lastCounter)) {
          counter = lastCounter + 1
        }
      }

      const paddedCounter = String(counter).padStart(4, '0') // "0001", "0002", dst
      const nomorNota = `${prefix}${paddedCounter}`

      // 4. Hitung total penjualan
      const totalPenjualan = input.items.reduce((sum, item) => sum + (item.jumlah * item.harga_jual), 0)

      // 5. Simpan header penjualan
      const { data: penjualan, error: pembError } = await supabase
        .from('penjualan')
        .insert({
          nomor_nota: nomorNota,
          outlet_id: input.outlet_id,
          tanggal_transaksi: input.tanggal_transaksi,
          total_penjualan: totalPenjualan
        })
        .select()
        .single()

      if (pembError) throw new Error(pembError.message)
      createdPenjualanId = penjualan.id

      // 6. Simpan detail item penjualan & proses FIFO & kurangi stok master
      for (const item of input.items) {
        const total = item.jumlah * item.harga_jual
        const { data: salesItem, error: salesItemError } = await supabase
          .from('penjualan_items')
          .insert({
            penjualan_id: penjualan.id,
            barang_id: item.barang_id,
            jumlah: item.jumlah,
            harga_jual: item.harga_jual,
            total: total
          })
          .select()
          .single()

        if (salesItemError) throw new Error(salesItemError.message)
        insertedItemIds.push(salesItem.id)

        // Jalankan FIFO Engine
        const fifoRes = await fifoService.deductFIFO(item.barang_id, item.jumlah, salesItem.id)
        if (!fifoRes.success || !fifoRes.data) {
          throw new Error(fifoRes.message || 'Gagal memproses alokasi FIFO.')
        }
        fifoDeductions.push({
          barangId: item.barang_id,
          deductionData: fifoRes.data
        })

        // Kurangi stok di master_barang
        const { data: barangCurrent, error: fetchCurrentError } = await supabase
          .from('master_barang')
          .select('stok_saat_ini')
          .eq('id', item.barang_id)
          .single()

        if (fetchCurrentError) throw new Error(fetchCurrentError.message)

        const currentStock = Number(barangCurrent.stok_saat_ini)
        const { error: updateStokError } = await supabase
          .from('master_barang')
          .update({ stok_saat_ini: currentStock - item.jumlah })
          .eq('id', item.barang_id)

        if (updateStokError) throw new Error(updateStokError.message)
        stockUpdates.push({ barangId: item.barang_id, amountAdded: item.jumlah })
      }

      // 7. Catat ke nota_penjualan
      const { data: notaRecord, error: notaError } = await supabase
        .from('nota_penjualan')
        .insert({
          penjualan_id: penjualan.id,
          nomor_nota: nomorNota
        })
        .select()
        .single()

      if (notaError) throw new Error(notaError.message)
      insertedNotaId = notaRecord.id

      // Selesai dengan sukses, ambil data lengkap penjualan untuk nota preview
      const { data: finalPenjualan, error: finalError } = await supabase
        .from('penjualan')
        .select(`
          id,
          nomor_nota,
          tanggal_transaksi,
          total_penjualan,
          master_outlet ( nama_outlet, nomor_telepon ),
          penjualan_items (
            id,
            jumlah,
            harga_jual,
            total,
            master_barang ( nama_barang )
          )
        `)
        .eq('id', penjualan.id)
        .single()

      if (finalError) throw new Error(finalError.message)

      return { success: true, message: 'Transaksi penjualan berhasil disimpan.', data: finalPenjualan }
    } catch (err: any) {
      // ROLLBACK TRANSAKSI MANUAL
      if (insertedNotaId) {
        await supabase.from('nota_penjualan').delete().eq('id', insertedNotaId)
      }
      
      // Rollback FIFO usages dan kembalikan stok batch
      for (const deduction of fifoDeductions) {
        for (const usageId of deduction.deductionData.insertedUsageIds) {
          await supabase.from('batch_fifo_usage').delete().eq('id', usageId)
        }
        for (const batch of deduction.deductionData.updatedBatches) {
          await supabase.from('batch_fifo').update({ jumlah_sisa: batch.oldSisa }).eq('id', batch.id)
        }
      }

      // Rollback master stock
      for (const update of stockUpdates) {
        const { data: bar } = await supabase.from('master_barang').select('stok_saat_ini').eq('id', update.barangId).single()
        if (bar) {
          await supabase.from('master_barang').update({ stok_saat_ini: Number(bar.stok_saat_ini) + update.amountAdded }).eq('id', update.barangId)
        }
      }

      // Hapus penjualan_items
      for (const itemId of insertedItemIds) {
        await supabase.from('penjualan_items').delete().eq('id', itemId)
      }

      // Hapus penjualan header
      if (createdPenjualanId) {
        await supabase.from('penjualan').delete().eq('id', createdPenjualanId)
      }

      return { success: false, message: err.message || 'Gagal menyimpan transaksi penjualan.', data: null }
    }
  },

  getById: async (id: string): Promise<{ success: boolean; message: string; data: any }> => {
    try {
      const { data, error } = await supabase
        .from('penjualan')
        .select(`
          id,
          nomor_nota,
          tanggal_transaksi,
          total_penjualan,
          master_outlet ( nama_outlet, nomor_telepon ),
          penjualan_items (
            id,
            jumlah,
            harga_jual,
            total,
            master_barang ( nama_barang )
          )
        `)
        .eq('id', id)
        .single()

      if (error) throw error
      return { success: true, message: 'Data penjualan berhasil diambil.', data }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal mengambil data penjualan.', data: null }
    }
  }
}
