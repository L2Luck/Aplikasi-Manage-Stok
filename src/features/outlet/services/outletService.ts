import { supabase } from '@/lib/supabase'
import type { Outlet } from '../types/outletType'

export const outletService = {
  getAll: async (searchQuery = ''): Promise<{ success: boolean; message: string; data: Outlet[] | null }> => {
    try {
      let query = supabase.from('master_outlet').select('*')
      
      if (searchQuery.trim() !== '') {
        query = query.ilike('nama_outlet', `%${searchQuery}%`)
      }
      
      query = query.order('nama_outlet', { ascending: true })
      
      const { data, error } = await query
      if (error) {
        return { success: false, message: error.message, data: null }
      }
      return { success: true, message: 'Data outlet berhasil diambil.', data: data as Outlet[] }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal mengambil data outlet.', data: null }
    }
  },

  create: async (outlet: Omit<Outlet, 'id' | 'created_at' | 'updated_at'>): Promise<{ success: boolean; message: string; data: Outlet | null }> => {
    try {
      // Validasi: Cek duplikasi nama
      const { data: existing, error: checkError } = await supabase
        .from('master_outlet')
        .select('id')
        .eq('nama_outlet', outlet.nama_outlet)
        .maybeSingle()
        
      if (checkError) {
        return { success: false, message: checkError.message, data: null }
      }
      
      if (existing) {
        return { success: false, message: 'Outlet sudah tersedia.', data: null }
      }

      const { data, error } = await supabase
        .from('master_outlet')
        .insert(outlet)
        .select()
        .single()
        
      if (error) {
        return { success: false, message: error.message, data: null }
      }
      return { success: true, message: 'Outlet berhasil ditambahkan.', data: data as Outlet }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal menambahkan outlet.', data: null }
    }
  },

  update: async (id: string, outlet: Partial<Omit<Outlet, 'id' | 'created_at' | 'updated_at'>>): Promise<{ success: boolean; message: string; data: Outlet | null }> => {
    try {
      // Validasi: Cek duplikasi nama jika nama diubah
      if (outlet.nama_outlet) {
        const { data: existing, error: checkError } = await supabase
          .from('master_outlet')
          .select('id')
          .eq('nama_outlet', outlet.nama_outlet)
          .neq('id', id)
          .maybeSingle()
          
        if (checkError) {
          return { success: false, message: checkError.message, data: null }
        }
        
        if (existing) {
          return { success: false, message: 'Nama outlet sudah digunakan.', data: null }
        }
      }

      const { data, error } = await supabase
        .from('master_outlet')
        .update({ ...outlet, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()
        
      if (error) {
        return { success: false, message: error.message, data: null }
      }
      return { success: true, message: 'Outlet berhasil diperbarui.', data: data as Outlet }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal memperbarui outlet.', data: null }
    }
  },

  delete: async (id: string): Promise<{ success: boolean; message: string; data: null }> => {
    try {
      // Validasi: Cek relasi dengan transaksi penjualan
      const { count, error: checkError } = await supabase
        .from('penjualan')
        .select('id', { count: 'exact', head: true })
        .eq('outlet_id', id)
        
      if (checkError) {
        return { success: false, message: checkError.message, data: null }
      }
      
      if (count && count > 0) {
        return { success: false, message: 'Outlet tidak dapat dihapus karena masih digunakan.', data: null }
      }

      const { error } = await supabase
        .from('master_outlet')
        .delete()
        .eq('id', id)
        
      if (error) {
        return { success: false, message: 'Outlet tidak dapat dihapus karena masih digunakan.', data: null }
      }
      
      return { success: true, message: 'Outlet berhasil dihapus.', data: null }
    } catch (err: any) {
      return { success: false, message: err.message || 'Gagal menghapus outlet.', data: null }
    }
  }
}
