import { supabase } from '../../../lib/supabase'
import type { SignInWithPasswordCredentials } from '@supabase/supabase-js'

export const authService = {
  login: async (credentials: SignInWithPasswordCredentials) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword(credentials)
      if (error) {
        return { success: false, message: error.message, data: null }
      }
      return { success: true, message: 'Login berhasil.', data }
    } catch (err: any) {
      return { success: false, message: err.message || 'Terjadi kesalahan sistem.', data: null }
    }
  },
  logout: async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        return { success: false, message: error.message, data: null }
      }
      return { success: true, message: 'Logout berhasil.', data: null }
    } catch (err: any) {
      return { success: false, message: err.message || 'Terjadi kesalahan sistem.', data: null }
    }
  }
}
