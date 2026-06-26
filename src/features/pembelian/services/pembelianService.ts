import { supabase } from '@/lib/supabase'

export interface PembelianInput {
  tanggal_transaksi: string
  nama_barang: string
  harga_kulakan: number
  harga_jual: number
  jumlah: number
}

export const pembelianService = {
  create: async (input: PembelianInput): Promise<{ success: boolean; message: string; data: any }> => {
    let insertedPembelianId: string | null = null
    let insertedItemId: string | null = null
    let createdBarangId: string | null = null
    let oldHargaJual: number | null = null
    let oldStok: number | null = null
    let isNewBarang = false

    try {
      // 1. Cek apakah barang sudah ada di master_barang
      let { data: barang, error: barangError } = await supabase
        .from('master_barang')
        .select('*')
        .eq('nama_barang', input.nama_barang)
        .maybeSingle()

      if (barangError) throw new Error(barangError.message)

      let barangId = barang?.id

      if (!barang) {
        // Jika barang belum ada, buat Master Barang baru
        isNewBarang = true
        const { data: newBarang, error: createBarangError } = await supabase
          .from('master_barang')
          .insert({
            nama_barang: input.nama_barang,
            harga_jual: input.harga_jual,
            stok_saat_ini: 0,
            stok_minimum: 0
          })
          .select()
          .single()

        if (createBarangError) throw new Error(createBarangError.message)
        barangId = newBarang.id
        createdBarangId = newBarang.id
      } else {
        oldHargaJual = Number(barang.harga_jual)
        oldStok = Number(barang.stok_saat_ini)
      }

      // 2. Simpan header pembelian
      const { data: pembelian, error: pembError } = await supabase
        .from('pembelian')
        .insert({ tanggal_transaksi: input.tanggal_transaksi })
        .select()
        .single()

      if (pembError) throw new Error(pembError.message)
      insertedPembelianId = pembelian.id

      // 3. Simpan pembelian_items
      const total = input.jumlah * input.harga_kulakan
      const { data: item, error: itemError } = await supabase
        .from('pembelian_items')
        .insert({
          pembelian_id: pembelian.id,
          barang_id: barangId,
          jumlah: input.jumlah,
          harga_kulakan: input.harga_kulakan,
          harga_jual: input.harga_jual,
          total: total
        })
        .select()
        .single()

      if (itemError) throw new Error(itemError.message)
      insertedItemId = item.id

      // 4. Tambah batch_fifo baru
      const { error: fifoError } = await supabase
        .from('batch_fifo')
        .insert({
          pembelian_item_id: item.id,
          barang_id: barangId,
          harga_kulakan: input.harga_kulakan,
          jumlah_awal: input.jumlah,
          jumlah_sisa: input.jumlah
        })

      if (fifoError) throw new Error(fifoError.message)

      // 5. Update stok_saat_ini dan harga_jual di master_barang
      const currentStok = isNewBarang ? 0 : Number(barang?.stok_saat_ini || 0)
      const { error: updateBarangError } = await supabase
        .from('master_barang')
        .update({
          stok_saat_ini: currentStok + input.jumlah,
          harga_jual: input.harga_jual // Harga jual terbaru menggantikan harga jual lama
        })
        .eq('id', barangId)

      if (updateBarangError) throw new Error(updateBarangError.message)

      return { success: true, message: 'Transaksi pembelian berhasil disimpan.', data: item }
    } catch (err: any) {
      // ROLLBACK MANUAL
      if (insertedItemId) {
        await supabase.from('batch_fifo').delete().eq('pembelian_item_id', insertedItemId)
        await supabase.from('pembelian_items').delete().eq('id', insertedItemId)
      }
      if (insertedPembelianId) {
        await supabase.from('pembelian').delete().eq('id', insertedPembelianId)
      }
      if (isNewBarang && createdBarangId) {
        await supabase.from('master_barang').delete().eq('id', createdBarangId)
      } else if (!isNewBarang && createdBarangId) {
        // kembalikan harga jual dan stok lama jika bukan barang baru tapi sudah ter-update
        await supabase
          .from('master_barang')
          .update({
            stok_saat_ini: oldStok,
            harga_jual: oldHargaJual
          })
          .eq('id', createdBarangId)
      }

      return { success: false, message: err.message || 'Terjadi kesalahan saat menyimpan pembelian.', data: null }
    }
  },

  updateItem: async (
    itemId: string,
    updates: { tanggal_transaksi: string; jumlah: number; harga_kulakan: number; harga_jual: number }
  ): Promise<{ success: boolean; message: string; data: any }> => {
    try {
      // 1. Ambil data lama pembelian_item dan batch_fifo
      const { data: oldItem, error: itemError } = await supabase
        .from('pembelian_items')
        .select('*, batch_fifo(*)')
        .eq('id', itemId)
        .single()

      if (itemError) throw new Error(itemError.message)

      const batch = Array.isArray(oldItem.batch_fifo) ? oldItem.batch_fifo[0] : oldItem.batch_fifo
      if (!batch) throw new Error('Data batch FIFO tidak ditemukan.')

      // 2. Validasi: Apakah batch sudah pernah digunakan?
      const { count: usageCount, error: usageError } = await supabase
        .from('batch_fifo_usage')
        .select('id', { count: 'exact', head: true })
        .eq('batch_fifo_id', batch.id)

      if (usageError) throw new Error(usageError.message)
      if (usageCount && usageCount > 0) {
        return {
          success: false,
          message: 'Transaksi pembelian ini tidak dapat diubah karena stoknya telah digunakan pada transaksi penjualan.',
          data: null
        }
      }

      // 3. Ambil data master barang saat ini
      const { data: barang, error: barangError } = await supabase
        .from('master_barang')
        .select('*')
        .eq('id', oldItem.barang_id)
        .single()

      if (barangError) throw new Error(barangError.message)

      // 4. Hitung perbedaan stok
      const diffStok = updates.jumlah - Number(oldItem.jumlah)
      const newStok = Number(barang.stok_saat_ini) + diffStok

      if (newStok < 0) {
        return { success: false, message: 'Gagal mengubah transaksi: Perubahan menyebabkan stok menjadi negatif.', data: null }
      }

      // 5. Update data pembelian header (tanggal)
      const { error: headerError } = await supabase
        .from('pembelian')
        .update({ tanggal_transaksi: updates.tanggal_transaksi })
        .eq('id', oldItem.pembelian_id)

      if (headerError) throw new Error(headerError.message)

      // 6. Update pembelian_items
      const total = updates.jumlah * updates.harga_kulakan
      const { error: updateItemError } = await supabase
        .from('pembelian_items')
        .update({
          jumlah: updates.jumlah,
          harga_kulakan: updates.harga_kulakan,
          harga_jual: updates.harga_jual,
          total: total
        })
        .eq('id', itemId)

      if (updateItemError) throw new Error(updateItemError.message)

      // 7. Update batch_fifo
      const { error: updateFifoError } = await supabase
        .from('batch_fifo')
        .update({
          harga_kulakan: updates.harga_kulakan,
          jumlah_awal: updates.jumlah,
          jumlah_sisa: updates.jumlah
        })
        .eq('id', batch.id)

      if (updateFifoError) throw new Error(updateFifoError.message)

      // 8. Update master_barang stok & harga jual terbaru
      // Cek apakah ini transaksi pembelian paling baru
      const { data: latestPembelian } = await supabase
        .from('pembelian_items')
        .select('harga_jual, pembelian(tanggal_transaksi)')
        .eq('barang_id', oldItem.barang_id)
        .order('pembelian(tanggal_transaksi)', { ascending: false })
        .limit(1)

      const latestItem = latestPembelian?.[0]
      const shouldUpdateHargaJual = latestItem ? latestItem.harga_jual === oldItem.harga_jual : true

      const { error: updateBarangError } = await supabase
        .from('master_barang')
        .update({
          stok_saat_ini: newStok,
          ...(shouldUpdateHargaJual ? { harga_jual: updates.harga_jual } : {})
        })
        .eq('id', oldItem.barang_id)

      if (updateBarangError) throw new Error(updateBarangError.message)

      return { success: true, message: 'Transaksi pembelian berhasil diperbarui.', data: null }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal memperbarui transaksi pembelian.', data: null }
    }
  },

  deleteItem: async (itemId: string): Promise<{ success: boolean; message: string; data: null }> => {
    try {
      // 1. Ambil data pembelian_item dan batch_fifo
      const { data: item, error: itemError } = await supabase
        .from('pembelian_items')
        .select('*, batch_fifo(*)')
        .eq('id', itemId)
        .single()

      if (itemError) throw new Error(itemError.message)

      const batch = Array.isArray(item.batch_fifo) ? item.batch_fifo[0] : item.batch_fifo
      if (!batch) throw new Error('Data batch FIFO tidak ditemukan.')

      // 2. Validasi: Apakah batch sudah terpakai di penjualan?
      const { count: usageCount, error: usageError } = await supabase
        .from('batch_fifo_usage')
        .select('id', { count: 'exact', head: true })
        .eq('batch_fifo_id', batch.id)

      if (usageError) throw new Error(usageError.message)
      if (usageCount && usageCount > 0) {
        return {
          success: false,
          message: 'Transaksi pembelian ini tidak dapat dihapus karena stoknya telah digunakan pada transaksi penjualan.',
          data: null
        }
      }

      // 3. Ambil data master barang
      const { data: barang, error: barangError } = await supabase
        .from('master_barang')
        .select('*')
        .eq('id', item.barang_id)
        .single()

      if (barangError) throw new Error(barangError.message)

      const newStok = Number(barang.stok_saat_ini) - Number(item.jumlah)
      if (newStok < 0) {
        return { success: false, message: 'Gagal menghapus transaksi: Stok saat ini tidak mencukupi untuk melakukan pembatalan pembelian.', data: null }
      }

      // 4. Hapus batch_fifo
      const { error: deleteFifoError } = await supabase
        .from('batch_fifo')
        .delete()
        .eq('id', batch.id)

      if (deleteFifoError) throw new Error(deleteFifoError.message)

      // 5. Hapus pembelian_items
      const { error: deleteItemError } = await supabase
        .from('pembelian_items')
        .delete()
        .eq('id', itemId)

      if (deleteItemError) throw new Error(deleteItemError.message)

      // 6. Cek apakah pembelian header kosong. Jika ya, hapus headernya
      const { count: remainingItems, error: countError } = await supabase
        .from('pembelian_items')
        .select('id', { count: 'exact', head: true })
        .eq('pembelian_id', item.pembelian_id)

      if (countError) throw new Error(countError.message)

      if (remainingItems === 0) {
        await supabase.from('pembelian').delete().eq('id', item.pembelian_id)
      }

      // 7. Update master_barang (stok_saat_ini & hitung harga_jual terbaru dari sisa pembelian sebelumnya)
      const { data: prevPurchase } = await supabase
        .from('pembelian_items')
        .select('harga_jual, pembelian(tanggal_transaksi)')
        .eq('barang_id', item.barang_id)
        .order('pembelian(tanggal_transaksi)', { ascending: false })
        .limit(1)

      const latestHargaJual = prevPurchase?.[0] ? Number(prevPurchase[0].harga_jual) : Number(barang.harga_jual)

      const { error: updateBarangError } = await supabase
        .from('master_barang')
        .update({
          stok_saat_ini: newStok,
          harga_jual: latestHargaJual
        })
        .eq('id', item.barang_id)

      if (updateBarangError) throw new Error(updateBarangError.message)

      return { success: true, message: 'Transaksi pembelian berhasil dihapus.', data: null }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal menghapus transaksi pembelian.', data: null }
    }
  }
}
