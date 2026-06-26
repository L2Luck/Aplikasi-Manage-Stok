import React, { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { pengeluaranService } from '../services/pengeluaranService'
import type { PengeluaranSummary } from '../services/pengeluaranService'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CurrencyInput } from '@/components/ui/currency-input'
import { Card, CardContent } from '@/components/ui/card'
import { useToast } from '@/hooks/useToast'
import { formatRupiah } from '@/utils/currency'
import { AlertCircle } from 'lucide-react'

const categories = [
  'BBM', 'Gaji', 'Listrik', 'Air', 'Internet', 
  'Operasional', 'Transportasi', 'Perawatan Kendaraan', 
  'Administrasi', 'Lain-lain'
]

const pengeluaranSchema = z.object({
  tanggal: z.string().min(1, 'Tanggal wajib diisi'),
  kategori: z.string().min(1, 'Kategori wajib diisi'),
  keterangan: z.string().optional().nullable(),
  metode_pembayaran: z.enum(['Cash', 'Rekening']),
  jumlah: z.number().min(1, 'Jumlah pengeluaran harus lebih besar dari 0'),
})

type PengeluaranFormValues = z.infer<typeof pengeluaranSchema>

export const PengeluaranForm: React.FC = () => {
  const toast = useToast()
  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState<PengeluaranSummary>({ hariIni: 0, mingguIni: 0, bulanIni: 0 })
  const [recentList, setRecentList] = useState<any[]>([])

  const today = new Date().toISOString().split('T')[0]

  const { register, control, handleSubmit, watch, reset, formState: { errors } } = useForm<PengeluaranFormValues>({
    resolver: zodResolver(pengeluaranSchema),
    defaultValues: {
      tanggal: today,
      kategori: 'Operasional',
      keterangan: '',
      metode_pembayaran: 'Cash',
      jumlah: 0
    }
  })

  const watchTanggal = watch('tanggal')

  // Load summary and recent list
  const loadData = async () => {
    const sumRes = await pengeluaranService.getSummary(today)
    if (sumRes.success && sumRes.data) {
      setSummary(sumRes.data)
    }

    const listRes = await pengeluaranService.getRecent(5)
    if (listRes.success && listRes.data) {
      setRecentList(listRes.data)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const onSubmit = async (values: PengeluaranFormValues) => {
    setLoading(true)
    const res = await pengeluaranService.create({
      ...values,
      keterangan: values.keterangan ?? null
    })
    if (res.success) {
      toast.success(res.message)
      // Reset form tetapi pertahankan tanggal dan kategori terakhir
      reset({
        tanggal: watchTanggal,
        kategori: values.kategori,
        keterangan: '',
        metode_pembayaran: values.metode_pembayaran,
        jumlah: 0
      })
      // Reload summaries
      loadData()
    } else {
      toast.error(res.message)
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-rose-500">
          <CardContent className="p-4 flex flex-col gap-1 items-start">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pengeluaran Hari Ini</span>
            <span className="text-lg font-extrabold text-slate-800">{formatRupiah(summary.hariIni)}</span>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-4 flex flex-col gap-1 items-start">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Minggu Ini</span>
            <span className="text-lg font-extrabold text-slate-800">{formatRupiah(summary.mingguIni)}</span>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4 flex flex-col gap-1 items-start">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Bulan Ini</span>
            <span className="text-lg font-extrabold text-slate-800">{formatRupiah(summary.bulanIni)}</span>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
        {/* FORM CONTENT */}
        <form onSubmit={handleSubmit(onSubmit)} className="md:col-span-3 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          <div className="flex flex-col gap-1 border-b border-gray-50 pb-3 text-left">
            <h3 className="text-base font-bold text-gray-800">Catat Pengeluaran Operasional</h3>
            <p className="text-xs text-gray-400">Masukkan biaya pengeluaran operasional di bawah.</p>
          </div>

          <div className="flex flex-col gap-4">
            <Input
              type="date"
              label="Tanggal"
              error={errors.tanggal?.message}
              {...register('tanggal')}
            />

            <div className="flex flex-col gap-1.5 w-full text-left">
              <label className="text-xs font-semibold text-gray-600 tracking-wide">
                Kategori
              </label>
              <select
                {...register('kategori')}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.kategori && <span className="text-xs text-red-500">{errors.kategori.message}</span>}
            </div>

            <Input
              type="text"
              label="Keterangan"
              placeholder="Contoh: Beli bensin mobil box pengiriman"
              error={errors.keterangan?.message}
              {...register('keterangan')}
            />

            <div className="flex flex-col gap-1.5 w-full text-left">
              <label className="text-xs font-semibold text-gray-600 tracking-wide">
                Metode Pembayaran
              </label>
              <select
                {...register('metode_pembayaran')}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              >
                <option value="Cash">Cash (Tunai)</option>
                <option value="Rekening">Rekening (Bank Transfer)</option>
              </select>
              {errors.metode_pembayaran && <span className="text-xs text-red-500">{errors.metode_pembayaran.message}</span>}
            </div>

            <Controller
              name="jumlah"
              control={control}
              render={({ field }) => (
                <CurrencyInput
                  label="Jumlah Biaya (Nominal)"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.jumlah?.message}
                />
              )}
            />
          </div>

          <div className="flex gap-3 justify-end border-t border-gray-50 pt-4 mt-2">
            <Button
              type="button"
              variant="secondary"
              disabled={loading}
              onClick={() => reset({
                tanggal: today,
                kategori: 'Operasional',
                keterangan: '',
                metode_pembayaran: 'Cash',
                jumlah: 0
              })}
              className="px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Reset
            </Button>
            <Button
              type="submit"
              loading={loading}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            >
              Simpan Biaya
            </Button>
          </div>
        </form>

        {/* RECENT EXPENSES LIST */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex flex-col gap-1 text-left">
            <h4 className="text-sm font-bold text-gray-800">Biaya Terbaru</h4>
            <p className="text-[11px] text-gray-400 font-medium">5 transaksi pengeluaran terakhir.</p>
          </div>

          {recentList.length === 0 ? (
            <Card className="border-dashed border-gray-200">
              <CardContent className="p-6 flex flex-col items-center justify-center text-gray-400 gap-2 text-center text-xs font-medium">
                <AlertCircle size={32} className="text-gray-300" />
                Belum ada pengeluaran dicatat.
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-3">
              {recentList.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4 flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-800 bg-gray-100 px-2 py-0.5 rounded-lg">{item.kategori}</span>
                      <span className="text-gray-450 font-medium">{item.tanggal}</span>
                    </div>
                    {item.keterangan && (
                      <p className="text-xs text-gray-600 text-left font-medium line-clamp-1">{item.keterangan}</p>
                    )}
                    <div className="flex justify-between items-center text-xs pt-1.5 border-t border-gray-50 mt-0.5">
                      <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">Bayar via {item.metode_pembayaran}</span>
                      <span className="font-bold text-red-500">{formatRupiah(item.jumlah)}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
