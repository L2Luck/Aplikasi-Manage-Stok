import { supabase } from '@/lib/supabase'

export interface KeuanganData {
  piutang: number
  cash: number
  rekening: number
  hutang: number
}

export interface ValuationData {
  nilaiModalGudang: number
  potensiPenjualan: number
}

const SINGLE_ROW_ID = '00000000-0000-0000-0000-000000000000'

export const keuanganService = {
  getKeuangan: async (): Promise<{ success: boolean; message: string; data: KeuanganData | null }> => {
    try {
      const { data, error } = await supabase
        .from('keuangan')
        .select('piutang, cash, rekening, hutang')
        .eq('id', SINGLE_ROW_ID)
        .maybeSingle()

      if (error) throw error

      if (!data) {
        return {
          success: true,
          message: 'Data keuangan kosong, mengembalikan nilai default.',
          data: { piutang: 0, cash: 0, rekening: 0, hutang: 0 }
        }
      }

      return {
        success: true,
        message: 'Data keuangan berhasil diambil.',
        data: {
          piutang: Number(data.piutang || 0),
          cash: Number(data.cash || 0),
          rekening: Number(data.rekening || 0),
          hutang: Number(data.hutang || 0)
        }
      }
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Gagal mengambil data keuangan.',
        data: null
      }
    }
  },

  updateKeuangan: async (input: KeuanganData): Promise<{ success: boolean; message: string; data: KeuanganData | null }> => {
    try {
      const { data, error } = await supabase
        .from('keuangan')
        .upsert({
          id: SINGLE_ROW_ID,
          piutang: input.piutang,
          cash: input.cash,
          rekening: input.rekening,
          hutang: input.hutang,
          updated_at: new Date().toISOString()
        })
        .select('piutang, cash, rekening, hutang')
        .single()

      if (error) throw error

      return {
        success: true,
        message: 'Data keuangan berhasil diperbarui.',
        data: {
          piutang: Number(data.piutang || 0),
          cash: Number(data.cash || 0),
          rekening: Number(data.rekening || 0),
          hutang: Number(data.hutang || 0)
        }
      }
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Gagal memperbarui data keuangan.',
        data: null
      }
    }
  },

  getValuation: async (): Promise<{ success: boolean; message: string; data: ValuationData | null }> => {
    try {
      // 1. Nilai Modal Gudang (FIFO)
      const { data: fifoData, error: fifoErr } = await supabase
        .from('batch_fifo')
        .select('jumlah_sisa, harga_kulakan')
        .gt('jumlah_sisa', 0)

      if (fifoErr) throw fifoErr

      const nilaiModalGudang = (fifoData || []).reduce(
        (sum, item) => sum + Number(item.jumlah_sisa) * Number(item.harga_kulakan),
        0
      )

      // 2. Potensi Penjualan Gudang
      const { data: barangData, error: barangErr } = await supabase
        .from('master_barang')
        .select('stok_saat_ini, harga_jual')

      if (barangErr) throw barangErr

      const potensiPenjualan = (barangData || []).reduce(
        (sum, item) => sum + Number(item.stok_saat_ini) * Number(item.harga_jual),
        0
      )

      return {
        success: true,
        message: 'Valuasi stok berhasil dihitung.',
        data: {
          nilaiModalGudang,
          potensiPenjualan
        }
      }
    } catch (err: any) {
      return {
        success: false,
        message: err.message || 'Gagal menghitung valuasi stok.',
        data: null
      }
    }
  }
}
