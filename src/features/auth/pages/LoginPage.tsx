import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/hooks/useToast'
import { authService } from '../services/authService'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Eye, EyeOff, Lock, Mail, Shield } from 'lucide-react'

const loginSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export const LoginPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema)
  })
  
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  const onSubmit = async (values: LoginFormValues) => {
    setLoading(true)
    const result = await authService.login(values)
    if (result.success) {
      toast.success(result.message)
      navigate('/dashboard')
    } else {
      toast.error(result.message || 'Email atau password salah.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl flex flex-col gap-6 text-white relative z-10">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-14 h-14 bg-blue-600/15 border border-blue-500/25 rounded-2xl flex items-center justify-center text-blue-400 shadow-inner">
            <Shield size={28} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Manage Stok & Keuangan
          </h2>
          <p className="text-xs text-gray-400 max-w-[280px]">
            Masuk ke dasbor bisnis Anda untuk mengelola pembelian, stok, dan keuangan.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="relative">
            <Input
              type="email"
              placeholder="nama@email.com"
              label="Alamat Email"
              className="bg-white/5 border-white/10 text-white placeholder-gray-500 focus:ring-blue-500/20 focus:border-blue-500 pl-10"
              error={errors.email?.message}
              {...register('email')}
            />
            <Mail className="absolute left-3.5 top-[39px] text-gray-500" size={16} />
          </div>

          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              label="Kata Sandi"
              className="bg-white/5 border-white/10 text-white placeholder-gray-500 focus:ring-blue-500/20 focus:border-blue-500 pl-10 pr-10"
              error={errors.password?.message}
              {...register('password')}
            />
            <Lock className="absolute left-3.5 top-[39px] text-gray-500" size={16} />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-[39px] text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <Button
            type="submit"
            loading={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/10 border border-blue-500/10 mt-2 py-3"
          >
            Masuk ke Aplikasi
          </Button>
        </form>
      </div>
    </div>
  )
}
