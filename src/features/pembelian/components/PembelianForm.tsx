import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { pembelianService } from '../services/pembelianService'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CurrencyInput } from '@/components/ui/currency-input'
import { BarangAutocomplete } from '@/components/ui/barang-autocomplete'
import { useToast } from '@/hooks/useToast'

const pembelianSchema = z.object({
  tanggal_transaksi: z.string().min(1, 'Tanggal transaksi wajib diisi'),
  nama_barang: z.string().min(1, 'Nama barang wajib diisi'),
  harga_kulakan: z.number().min(1, 'Harga kulakan harus lebih besar dari 0'),
  harga_jual: z.number().min(1, 'Harga jual harus lebih besar dari 0'),
  jumlah: z.number().min(1, 'Jumlah pembelian harus lebih besar dari 0'),
})

type PembelianFormValues = z.infer<typeof pembelianSchema>

export const PembelianForm: React.FC = () => {
  const toast = useToast()
  const [loading, setLoading] = useState(false)

  // Default tanggal_transaksi ke hari ini
  const today = new Date().toISOString().split('T')[0]

  const { register, control, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<PembelianFormValues>({
    resolver: zodResolver(pembelianSchema),
    defaultValues: {
      tanggal_transaksi: today,
      nama_barang: '',
      harga_kulakan: 0,
      harga_jual: 0,
      jumlah: 0
    }
  })

  const watchTanggal = watch('tanggal_transaksi')

  const onSubmit = async (values: PembelianFormValues) => {
    setLoading(true)
    // Convert total harga_kulakan to unit price
    const unitHargaBeli = values.harga_kulakan / values.jumlah
    const res = await pembelianService.create({
      ...values,
      harga_kulakan: unitHargaBeli
    })
    if (res.success) {
      toast.success(res.message)
      // Reset form tetapi pertahankan tanggal transaksi untuk penginputan berulang cepat
      reset({
        tanggal_transaksi: watchTanggal,
        nama_barang: '',
        harga_kulakan: 0,
        harga_jual: 0,
        jumlah: 0
      })
    } else {
      toast.error(res.message)
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col gap-5 max-w-xl mx-auto">
      <div className="flex flex-col gap-1 border-b border-gray-50 pb-3 text-left">
        <h3 className="text-base font-bold text-gray-800">Catat Transaksi Pembelian</h3>
        <p className="text-xs text-gray-400">Gunakan form ini untuk mencatat stok masuk (baik barang baru maupun restok barang lama).</p>
      </div>

      <div className="flex flex-col gap-4">
        {/* Tanggal Transaksi */}
        <Input
          type="date"
          label="Tanggal Pembelian"
          error={errors.tanggal_transaksi?.message}
          {...register('tanggal_transaksi')}
        />

        {/* Nama Barang Autocomplete */}
        <Controller
          name="nama_barang"
          control={control}
          render={({ field }) => (
            <BarangAutocomplete
              label="Nama Barang"
              value={field.value}
              onChange={(val) => {
                field.onChange(val)
                setValue('harga_jual', 0) // Biarkan kosong/0 jika barang baru atau sedang diketik
              }}
              onSelectBarang={(barang) => {
                setValue('nama_barang', barang.nama_barang)
                setValue('harga_jual', Number(barang.harga_jual))
              }}
              error={errors.nama_barang?.message}
              placeholder="Cari atau ketik nama barang baru..."
            />
          )}
        />

        {/* Jumlah */}
        <Input
          type="number"
          label="Jumlah Pembelian"
          placeholder="Jumlah barang yang dibeli"
          error={errors.jumlah?.message}
          {...register('jumlah', { valueAsNumber: true })}
        />

        {/* Harga Kulakan */}
        <Controller
          name="harga_kulakan"
          control={control}
          render={({ field }) => (
            <CurrencyInput
              label="Total Harga Kulakan (Beli)"
              value={field.value}
              onChange={field.onChange}
              error={errors.harga_kulakan?.message}
            />
          )}
        />

        {/* Harga Jual */}
        <Controller
          name="harga_jual"
          control={control}
          render={({ field }) => (
            <CurrencyInput
              label="Harga Jual Satuan (Terbaru)"
              value={field.value}
              onChange={field.onChange}
              error={errors.harga_jual?.message}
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
            tanggal_transaksi: today,
            nama_barang: '',
            harga_kulakan: 0,
            harga_jual: 0,
            jumlah: 0
          })}
          className="px-5 py-2.5 rounded-xl cursor-pointer"
        >
          Reset Form
        </Button>
        <Button
          type="submit"
          loading={loading}
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
        >
          Simpan Pembelian
        </Button>
      </div>
    </form>
  )
}
