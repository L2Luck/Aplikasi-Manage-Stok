import { supabase } from '@/lib/supabase'

export interface PengeluaranInput {
  tanggal: string
  kategori: string
  keterangan: string | null
  metode_pembayaran: 'Cash' | 'Rekening'
  jumlah: number
}

export interface PengeluaranSummary {
  hariIni: number
  mingguIni: number
  bulanIni: number
}

export const pengeluaranService = {
  create: async (input: PengeluaranInput): Promise<{ success: boolean; message: string; data: any }> => {
    try {
      const { data, error } = await supabase
        .from('pengeluaran')
        .insert({
          tanggal: input.tanggal,
          kategori: input.kategori,
          keterangan: input.keterangan || null,
          metode_pembayaran: input.metode_pembayaran,
          jumlah: input.jumlah
        })
        .select()
        .single()

      if (error) throw new Error(error.message)
      return { success: true, message: 'Transaksi pengeluaran berhasil disimpan.', data }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal menyimpan transaksi pengeluaran.', data: null }
    }
  },

  getSummary: async (currentDateStr: string): Promise<{ success: boolean; message: string; data: PengeluaranSummary | null }> => {
    try {
      const currentDate = new Date(currentDateStr)
      
      // 1. Hitung range Hari Ini
      const todayStr = currentDate.toISOString().split('T')[0]
      
      // 2. Hitung range Minggu Ini (Senin - Minggu)
      const day = currentDate.getDay() // 0 (Sun) - 6 (Sat)
      const diffToMonday = currentDate.getDate() - day + (day === 0 ? -6 : 1) // Senin
      const mondayDate = new Date(currentDate.setDate(diffToMonday))
      const sundayDate = new Date(mondayDate)
      sundayDate.setDate(mondayDate.getDate() + 6) // Minggu
      
      const startOfWeekStr = mondayDate.toISOString().split('T')[0]
      const endOfWeekStr = sundayDate.toISOString().split('T')[0]

      // Restore original currentDate instance
      const originalDate = new Date(currentDateStr)
      // 3. Hitung range Bulan Ini
      const year = originalDate.getFullYear()
      const month = originalDate.getMonth()
      const startOfMonthStr = new Date(year, month, 1).toISOString().split('T')[0]
      const endOfMonthStr = new Date(year, month + 1, 0).toISOString().split('T')[0]

      // Query Hari Ini
      const { data: dataToday, error: errToday } = await supabase
        .from('pengeluaran')
        .select('jumlah')
        .eq('tanggal', todayStr)

      if (errToday) throw new Error(errToday.message)

      // Query Minggu Ini
      const { data: dataWeek, error: errWeek } = await supabase
        .from('pengeluaran')
        .select('jumlah')
        .gte('tanggal', startOfWeekStr)
        .lte('tanggal', endOfWeekStr)

      if (errWeek) throw new Error(errWeek.message)

      // Query Bulan Ini
      const { data: dataMonth, error: errMonth } = await supabase
        .from('pengeluaran')
        .select('jumlah')
        .gte('tanggal', startOfMonthStr)
        .lte('tanggal', endOfMonthStr)

      if (errMonth) throw new Error(errMonth.message)

      const sum = (list: any[]) => list.reduce((s, item) => s + Number(item.jumlah), 0)

      return {
        success: true,
        message: 'Summary pengeluaran berhasil diambil.',
        data: {
          hariIni: sum(dataToday || []),
          mingguIni: sum(dataWeek || []),
          bulanIni: sum(dataMonth || [])
        }
      }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal mengambil summary pengeluaran.', data: null }
    }
  },

  getRecent: async (limit = 10): Promise<{ success: boolean; message: string; data: any[] | null }> => {
    try {
      const { data, error } = await supabase
        .from('pengeluaran')
        .select('*')
        .order('tanggal', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(limit)

      if (error) throw new Error(error.message)
      return { success: true, message: 'Data pengeluaran terbaru berhasil diambil.', data }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal mengambil data pengeluaran.', data: null }
    }
  }
}
