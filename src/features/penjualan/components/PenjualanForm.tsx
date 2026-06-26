import React, { useState, useEffect } from 'react'
import { outletService } from '@/features/outlet/services/outletService'
import { penjualanService } from '../services/penjualanService'
import type { Outlet } from '@/features/outlet/types/outletType'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CurrencyInput } from '@/components/ui/currency-input'
import { Dialog, DialogHeader, DialogTitle, DialogContent, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { BarangAutocomplete } from '@/components/ui/barang-autocomplete'
import { formatRupiah } from '@/utils/currency'
import { useToast } from '@/hooks/useToast'
import { Trash2, Plus, UserPlus, AlertCircle } from 'lucide-react'

// Dialog Preview Nota Component Stub (will be expanded in Step 10)
import { PreviewNotaDialog } from './PreviewNotaDialog'

interface SalesRow {
  key: string
  barangId: string
  namaBarang: string
  jumlah: number
  hargaJual: number
  stokTersedia: number
}

export const PenjualanForm: React.FC = () => {
  const toast = useToast()
  
  // Form header states
  const today = new Date().toISOString().split('T')[0]
  const [tanggalTransaksi, setTanggalTransaksi] = useState(today)
  const [outletId, setOutletId] = useState('')
  const [outlets, setOutlets] = useState<Outlet[]>([])
  
  // Dynamic rows state
  const [rows, setRows] = useState<SalesRow[]>([
    { key: Math.random().toString(36), barangId: '', namaBarang: '', jumlah: 1, hargaJual: 0, stokTersedia: 0 }
  ])

  // Dialog states
  const [isAddOutletOpen, setIsAddOutletOpen] = useState(false)
  const [newOutletName, setNewOutletName] = useState('')
  const [newOutletPhone, setNewOutletPhone] = useState('')
  const [savingOutlet, setSavingOutlet] = useState(false)

  // Invoice Preview state
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [createdInvoiceData, setCreatedInvoiceData] = useState<any>(null)
  
  const [submitting, setSubmitting] = useState(false)

  // Load Outlets
  const fetchOutlets = async () => {
    const res = await outletService.getAll()
    if (res.success && res.data) {
      setOutlets(res.data)
      if (res.data.length > 0 && !outletId) {
        setOutletId(res.data[0].id)
      }
    }
  }

  useEffect(() => {
    fetchOutlets()
  }, [])

  // Add a new item row
  const addRow = () => {
    setRows([
      ...rows,
      { key: Math.random().toString(36), barangId: '', namaBarang: '', jumlah: 1, hargaJual: 0, stokTersedia: 0 }
    ])
  }

  // Remove an item row
  const removeRow = (key: string) => {
    if (rows.length === 1) {
      toast.warning('Minimal harus ada 1 barang dalam transaksi.')
      return
    }
    setRows(rows.filter(row => row.key !== key))
  }

  // Update dynamic row field
  const updateRow = (key: string, updates: Partial<SalesRow>) => {
    setRows(rows.map(row => {
      if (row.key === key) {
        const updated = { ...row, ...updates }
        // Batasi jumlah agar tidak melebihi stok yang tersedia
        if (updates.jumlah !== undefined && updated.stokTersedia > 0) {
          if (updates.jumlah > updated.stokTersedia) {
            toast.warning(`Stok tersedia hanya ${updated.stokTersedia}. Jumlah disesuaikan ke stok maksimal.`)
            updated.jumlah = updated.stokTersedia
          }
          if (updates.jumlah < 1) {
            updated.jumlah = 1
          }
        }
        return updated
      }
      return row
    }))
  }

  // Calculate Grand Total
  const grandTotal = rows.reduce((sum, row) => sum + (row.jumlah * row.hargaJual), 0)

  // Quick Add Outlet on the fly
  const handleAddOutlet = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newOutletName.trim()) {
      toast.error('Nama outlet wajib diisi.')
      return
    }
    setSavingOutlet(true)
    const res = await outletService.create({
      nama_outlet: newOutletName,
      nomor_telepon: newOutletPhone || null
    })
    if (res.success && res.data) {
      toast.success(res.message)
      setOutlets([...outlets, res.data])
      setOutletId(res.data.id)
      setIsAddOutletOpen(false)
      setNewOutletName('')
      setNewOutletPhone('')
    } else {
      toast.error(res.message)
    }
    setSavingOutlet(false)
  }

  // Submit Sales
  const handleSaveSales = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!outletId) {
      toast.error('Silakan pilih outlet terlebih dahulu.')
      return
    }

    // Validasi rows
    const validItems = rows.filter(row => row.barangId)
    if (validItems.length === 0) {
      toast.error('Silakan pilih minimal 1 barang.')
      return
    }

    // Validasi stok baris
    for (const item of validItems) {
      if (item.jumlah > item.stokTersedia) {
        toast.error(`Stok "${item.namaBarang}" tidak mencukupi.`)
        return
      }
    }

    setSubmitting(true)
    const payload = {
      tanggal_transaksi: tanggalTransaksi,
      outlet_id: outletId,
      items: validItems.map(row => ({
        barang_id: row.barangId,
        jumlah: row.jumlah,
        harga_jual: row.hargaJual
      }))
    }

    const res = await penjualanService.create(payload)
    if (res.success && res.data) {
      toast.success(res.message)
      setCreatedInvoiceData(res.data)
      setIsPreviewOpen(true)
    } else {
      toast.error(res.message)
    }
    setSubmitting(false)
  }

  const handleResetForm = () => {
    setTanggalTransaksi(today)
    if (outlets.length > 0) {
      setOutletId(outlets[0].id)
    }
    setRows([
      { key: Math.random().toString(36), barangId: '', namaBarang: '', jumlah: 1, hargaJual: 0, stokTersedia: 0 }
    ])
  }

  return (
    <div className="w-full flex flex-col gap-6">
      <form onSubmit={handleSaveSales} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col gap-6 max-w-3xl mx-auto w-full">
        {/* Header Form */}
        <div className="flex flex-col gap-1 border-b border-gray-50 pb-3 text-left">
          <h3 className="text-base font-bold text-gray-800">Catat Transaksi Penjualan</h3>
          <p className="text-xs text-gray-400">Pilih outlet dan masukkan barang-barang yang dibeli.</p>
        </div>

        {/* Info Header (Tanggal & Outlet) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="date"
            label="Tanggal Penjualan"
            value={tanggalTransaksi}
            onChange={(e) => setTanggalTransaksi(e.target.value)}
          />

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-xs font-semibold text-gray-600 tracking-wide text-left flex items-center justify-between">
              <span>Pilih Outlet</span>
              <button
                type="button"
                onClick={() => setIsAddOutletOpen(true)}
                className="text-[10px] text-blue-600 hover:text-blue-700 font-bold flex items-center gap-0.5 cursor-pointer"
              >
                <UserPlus size={10} />
                + Outlet Baru
              </button>
            </label>
            
            {outlets.length === 0 ? (
              <div className="bg-rose-50 border border-rose-100 rounded-xl p-3 flex items-center gap-2 text-rose-800 text-xs">
                <AlertCircle size={14} className="shrink-0" />
                <span className="text-left leading-relaxed">
                  Outlet belum tersedia, silakan tambahkan terlebih dahulu.
                </span>
              </div>
            ) : (
              <select
                value={outletId}
                onChange={(e) => setOutletId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200"
              >
                {outlets.map((outlet) => (
                  <option key={outlet.id} value={outlet.id}>
                    {outlet.nama_outlet} {outlet.nomor_telepon ? `(${outlet.nomor_telepon})` : ''}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Dynamic Detail Items */}
        <div className="flex flex-col gap-3.5 mt-2">
          <div className="hidden md:grid grid-cols-12 gap-3 text-xs font-semibold text-gray-400 border-b border-gray-50 pb-2">
            <div className="col-span-5 text-left">Nama Barang</div>
            <div className="col-span-2 text-left">Stok Tersedia</div>
            <div className="col-span-1 text-left">Jumlah</div>
            <div className="col-span-2 text-left">Harga Jual</div>
            <div className="col-span-2 text-left">Subtotal</div>
          </div>

          <div className="flex flex-col gap-4 md:gap-3">
            {rows.map((row) => (
              <div 
                key={row.key} 
                className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end bg-slate-50/40 p-4 md:p-0 rounded-2xl border border-gray-100 md:border-none md:bg-transparent relative"
              >
                {/* Search / Autocomplete */}
                <div className="col-span-1 md:col-span-5">
                  <BarangAutocomplete
                    value={row.namaBarang}
                    onChange={(val) => updateRow(row.key, { namaBarang: val })}
                    onSelectBarang={(barang) => updateRow(row.key, {
                      barangId: barang.id,
                      namaBarang: barang.nama_barang,
                      hargaJual: Number(barang.harga_jual),
                      stokTersedia: Number(barang.stok_saat_ini)
                    })}
                    placeholder="Ketik nama barang..."
                    label={window.innerWidth < 768 ? 'Pilih Barang' : undefined}
                  />
                </div>

                {/* Stock Info */}
                <div className="col-span-1 md:col-span-2 text-left">
                  {window.innerWidth < 768 && <label className="text-[10px] text-gray-400 font-semibold uppercase">Stok Tersedia</label>}
                  <div className="h-[42px] flex items-center px-4 rounded-xl border border-gray-150 bg-white md:bg-gray-50 text-sm font-semibold text-gray-600">
                    {row.barangId ? row.stokTersedia : '-'}
                  </div>
                </div>

                {/* Qty Input */}
                <div className="col-span-1 md:col-span-1">
                  <Input
                    type="number"
                    min={1}
                    value={row.jumlah}
                    onChange={(e) => updateRow(row.key, { jumlah: parseInt(e.target.value, 10) || 0 })}
                    label={window.innerWidth < 768 ? 'Jumlah' : undefined}
                    disabled={!row.barangId}
                  />
                </div>

                {/* Sell Price (Editable) */}
                <div className="col-span-1 md:col-span-2 text-left">
                  <CurrencyInput
                    label={window.innerWidth < 768 ? 'Harga Jual' : undefined}
                    value={row.hargaJual}
                    onChange={(val) => updateRow(row.key, { hargaJual: val })}
                    disabled={!row.barangId}
                  />
                </div>

                {/* Subtotal & Action */}
                <div className="col-span-1 md:col-span-2 flex items-center justify-between gap-2.5">
                  <div className="text-left flex-1">
                    {window.innerWidth < 768 && <label className="text-[10px] text-gray-400 font-semibold uppercase block">Subtotal</label>}
                    <div className="h-[42px] flex items-center px-4 rounded-xl border border-gray-150 bg-white md:bg-gray-50 text-sm font-bold text-gray-800">
                      {formatRupiah(row.jumlah * row.hargaJual)}
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => removeRow(row.key)}
                    className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl cursor-pointer transition-colors md:mt-0"
                    title="Hapus Baris"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Row Button */}
        <div className="flex justify-start">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addRow}
            className="flex items-center gap-1.5 rounded-lg border-dashed text-blue-600 border-blue-200"
          >
            <Plus size={14} />
            Tambah Baris Barang
          </Button>
        </div>

        {/* Grand Total & Submissions */}
        <div className="border-t border-gray-50 pt-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 text-gray-800">
            <span className="text-sm font-semibold text-gray-400">Total Penjualan:</span>
            <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent">
              {formatRupiah(grandTotal)}
            </span>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <Button
              type="button"
              variant="secondary"
              disabled={submitting}
              onClick={handleResetForm}
              className="flex-1 md:flex-initial px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Reset Form
            </Button>
            <Button
              type="submit"
              loading={submitting}
              className="flex-1 md:flex-initial px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            >
              Simpan & Cetak Nota
            </Button>
          </div>
        </div>
      </form>

      {/* QUICK ADD OUTLET DIALOG */}
      <Dialog isOpen={isAddOutletOpen} onClose={() => setIsAddOutletOpen(false)}>
        <DialogHeader>
          <DialogTitle>Tambah Outlet Baru</DialogTitle>
          <DialogClose onClose={() => setIsAddOutletOpen(false)} />
        </DialogHeader>
        <form onSubmit={handleAddOutlet}>
          <DialogContent className="flex flex-col gap-4">
            <Input
              type="text"
              label="Nama Outlet"
              placeholder="Contoh: Toko Barokah Jaya"
              value={newOutletName}
              onChange={(e) => setNewOutletName(e.target.value)}
              required
            />
            <Input
              type="text"
              label="Nomor Telepon"
              placeholder="Contoh: 0812345678"
              value={newOutletPhone}
              onChange={(e) => setNewOutletPhone(e.target.value)}
            />
          </DialogContent>
          <DialogFooter>
            <Button variant="secondary" type="button" disabled={savingOutlet} onClick={() => setIsAddOutletOpen(false)}>
              Batal
            </Button>
            <Button type="submit" loading={savingOutlet}>
              Simpan
            </Button>
          </DialogFooter>
        </form>
      </Dialog>

      {/* PREVIEW NOTA DIALOG */}
      {createdInvoiceData && (
        <PreviewNotaDialog
          isOpen={isPreviewOpen}
          onClose={() => {
            setIsPreviewOpen(false)
            setCreatedInvoiceData(null)
            handleResetForm()
          }}
          nota={createdInvoiceData}
        />
      )}
    </div>
  )
}
