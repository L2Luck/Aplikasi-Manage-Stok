import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { keuanganService } from '@/features/keuangan/services/keuanganService'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CurrencyInput } from '@/components/ui/currency-input'
import { formatRupiah } from '@/utils/currency'
import { useToast } from '@/hooks/useToast'
import {
  Wallet,
  Warehouse,
  TrendingUp,
  Briefcase,
  Coins,
  ShieldCheck,
  RefreshCw
} from 'lucide-react'

const keuanganSchema = z.object({
  piutang: z.number().min(0, 'Nilai piutang tidak boleh kurang dari 0'),
  cash: z.number().min(0, 'Nilai cash tidak boleh kurang dari 0'),
  rekening: z.number().min(0, 'Nilai rekening tidak boleh kurang dari 0'),
  hutang: z.number().min(0, 'Nilai hutang tidak boleh kurang dari 0'),
})

type KeuanganFormValues = z.infer<typeof keuanganSchema>

export const KeuanganPage: React.FC = () => {
  const toast = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Valuation state (automatically calculated from database)
  const [valuation, setValuation] = useState({ nilaiModalGudang: 0, potensiPenjualan: 0 })

  const { control, handleSubmit, watch, reset, formState: { errors } } = useForm<KeuanganFormValues>({
    resolver: zodResolver(keuanganSchema),
    defaultValues: {
      piutang: 0,
      cash: 0,
      rekening: 0,
      hutang: 0
    }
  })

  // Watch fields for real-time calculations
  const watchPiutang = watch('piutang') || 0
  const watchCash = watch('cash') || 0
  const watchRekening = watch('rekening') || 0
  const watchHutang = watch('hutang') || 0

  // Fetch initial data
  const loadKeuanganData = async () => {
    setLoading(true)
    const valRes = await keuanganService.getValuation()
    if (valRes.success && valRes.data) {
      setValuation(valRes.data)
    } else {
      toast.error(valRes.message || 'Gagal menghitung valuasi stok.')
    }

    const finRes = await keuanganService.getKeuangan()
    if (finRes.success && finRes.data) {
      reset(finRes.data)
    } else {
      toast.error(finRes.message || 'Gagal mengambil data keuangan.')
    }
    setLoading(false)
  }

  useEffect(() => {
    loadKeuanganData()
  }, [])

  const onSubmit = async (values: KeuanganFormValues) => {
    setSaving(true)
    const res = await keuanganService.updateKeuangan(values)
    if (res.success) {
      toast.success(res.message)
      // Reload stats
      const valRes = await keuanganService.getValuation()
      if (valRes.success && valRes.data) {
        setValuation(valRes.data)
      }
    } else {
      toast.error(res.message)
    }
    setSaving(false)
  }

  // Real-time computations
  const nilaiModalGudang = valuation.nilaiModalGudang
  const potensiPenjualan = valuation.potensiPenjualan
  const totalAset = nilaiModalGudang + watchPiutang + watchCash + watchRekening
  const kekayaanBersih = totalAset - watchHutang

  if (loading) {
    return (
      <div className="flex flex-col gap-6 p-1 md:p-4 animate-pulse text-left">
        <div className="h-10 w-48 bg-slate-100 rounded-xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-96 bg-slate-100 rounded-2xl"></div>
          <div className="h-96 bg-slate-100 rounded-2xl"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 text-left max-w-5xl mx-auto">
      {/* PAGE HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Kalkulator & Neraca Keuangan</h2>
          <p className="text-xs text-gray-400 font-medium">Auto-hitung valuasi aset gudang, piutang, dan kekayaan bersih.</p>
        </div>
        <button
          onClick={loadKeuanganData}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl transition-all cursor-pointer"
        >
          <RefreshCw size={12} />
          Segarkan Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
        {/* MANUAL INPUT FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="md:col-span-2 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          <div className="flex flex-col gap-1 border-b border-gray-50 pb-3 text-left">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <Wallet size={16} className="text-blue-500" />
              Input Variabel Keuangan
            </h3>
            <p className="text-[11px] text-gray-400">Variabel kas dan kewajiban di luar stok gudang.</p>
          </div>

          <div className="flex flex-col gap-4">
            <Controller
              name="piutang"
              control={control}
              render={({ field }) => (
                <CurrencyInput
                  label="Total Piutang (Tagihan Outlet)"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.piutang?.message}
                />
              )}
            />

            <Controller
              name="cash"
              control={control}
              render={({ field }) => (
                <CurrencyInput
                  label="Uang Tunai (Cash di Tangan)"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.cash?.message}
                />
              )}
            />

            <Controller
              name="rekening"
              control={control}
              render={({ field }) => (
                <CurrencyInput
                  label="Saldo Rekening Bank (Cash di Bank)"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.rekening?.message}
                />
              )}
            />

            <Controller
              name="hutang"
              control={control}
              render={({ field }) => (
                <CurrencyInput
                  label="Total Hutang Dagang (Kewajiban)"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.hutang?.message}
                />
              )}
            />
          </div>

          <div className="border-t border-gray-50 pt-4 mt-2">
            <Button
              type="submit"
              loading={saving}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-sm shadow-blue-100"
            >
              Simpan Neraca Keuangan
            </Button>
          </div>
        </form>

        {/* REAL-TIME AUTO CALCULATED DATA */}
        <div className="md:col-span-3 flex flex-col gap-4 self-stretch">
          <div className="flex flex-col gap-1 text-left">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-emerald-500" />
              Perhitungan Neraca Real-time
            </h3>
            <p className="text-[11px] text-gray-400 font-medium">Berdasarkan data stok FIFO dan variabel input di samping.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {/* Modal Gudang (FIFO) */}
            <Card className="border border-gray-100 shadow-sm relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 text-white">
              <CardContent className="p-5 flex flex-col justify-between h-32">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">Modal Gudang (FIFO)</span>
                    <span className="text-lg font-black mt-2 text-white">{formatRupiah(nilaiModalGudang)}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/10 border border-white/10">
                    <Warehouse size={14} className="text-white" />
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-medium leading-relaxed">
                  Akumulasi batch sisa dikali harga beli.
                </span>
              </CardContent>
            </Card>

            {/* Potensi Penjualan */}
            <Card className="border border-gray-100 shadow-sm relative overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
              <CardContent className="p-5 flex flex-col justify-between h-32">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-bold text-emerald-100 uppercase tracking-wider">Potensi Penjualan Gudang</span>
                    <span className="text-lg font-black mt-2 text-white">{formatRupiah(potensiPenjualan)}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/10 border border-white/10">
                    <TrendingUp size={14} className="text-white" />
                  </div>
                </div>
                <span className="text-[10px] text-emerald-100/70 font-medium leading-relaxed">
                  Stok barang dikali harga jual aktif.
                </span>
              </CardContent>
            </Card>

            {/* Total Aset */}
            <Card className="border border-gray-100 shadow-sm relative overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-700 text-white col-span-1 sm:col-span-2">
              <CardContent className="p-5 flex flex-col justify-between h-36">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-bold text-indigo-100 uppercase tracking-wider">Total Aset Bisnis</span>
                    <span className="text-2xl font-black mt-2 text-white">{formatRupiah(totalAset)}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
                    <Briefcase size={18} className="text-white" />
                  </div>
                </div>
                <div className="text-[10px] text-indigo-100/80 font-medium border-t border-white/10 pt-2.5 flex justify-between">
                  <span>Modal Gudang + Piutang + Tunai + Bank</span>
                  <span className="font-extrabold text-emerald-300">Aset Lancar</span>
                </div>
              </CardContent>
            </Card>

            {/* Kekayaan Bersih */}
            <Card className="border border-gray-100 shadow-sm relative overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 text-white col-span-1 sm:col-span-2">
              <CardContent className="p-5 flex flex-col justify-between h-36">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] font-bold text-amber-100 uppercase tracking-wider">Kekayaan Bersih (Ekuitas)</span>
                    <span className="text-2xl font-black mt-2 text-white">{formatRupiah(kekayaanBersih)}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
                    <Coins size={18} className="text-white" />
                  </div>
                </div>
                <div className="text-[10px] text-amber-100/80 font-medium border-t border-white/10 pt-2.5 flex justify-between">
                  <span>Total Aset dikurangi Hutang Dagang</span>
                  <span className="font-extrabold text-amber-300">Ekuitas Pemilik</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
