import React, { useState, useEffect, useCallback } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useNavigate } from 'react-router-dom'
import { barangService } from '@/features/barang/services/barangService'
import { outletService } from '@/features/outlet/services/outletService'
import { pembelianService } from '@/features/pembelian/services/pembelianService'
import type { Barang, PurchaseHistoryItem } from '@/features/barang/types/barangType'
import type { Outlet } from '@/features/outlet/types/outletType'
import { useToast } from '@/hooks/useToast'
import { useDebounce } from '@/hooks/useDebounce'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogHeader, DialogTitle, DialogContent, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { CurrencyInput } from '@/components/ui/currency-input'
import { formatRupiah } from '@/utils/currency'
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  History, 
  AlertTriangle,
  Building,
  Package,
  Calendar
} from 'lucide-react'

// Zod schemas
const outletSchema = z.object({
  nama_outlet: z.string().min(1, 'Nama outlet wajib diisi'),
  nomor_telepon: z.string().optional().nullable(),
})

const editPembelianSchema = z.object({
  tanggal_transaksi: z.string().min(1, 'Tanggal wajib diisi'),
  jumlah: z.number().min(1, 'Jumlah harus lebih besar dari 0'),
  harga_kulakan: z.number().min(1, 'Harga kulakan harus lebih besar dari 0'),
  harga_jual: z.number().min(1, 'Harga jual harus lebih besar dari 0'),
})

type OutletFormValues = z.infer<typeof outletSchema>
type EditPembelianFormValues = z.infer<typeof editPembelianSchema>

export const MasterPage: React.FC = () => {
  const navigate = useNavigate()
  const toast = useToast()
  
  // Navigation tabs: 'barang' | 'outlet'
  const [activeTab, setActiveTab] = useState<'barang' | 'outlet'>('barang')
  
  // Search states
  const [searchBarang, setSearchBarang] = useState('')
  const [searchOutlet, setSearchOutlet] = useState('')
  const debouncedSearchBarang = useDebounce(searchBarang, 300)
  const debouncedSearchOutlet = useDebounce(searchOutlet, 300)

  // Data states
  const [barangList, setBarangList] = useState<Barang[]>([])
  const [outletList, setOutletList] = useState<Outlet[]>([])
  const [loading, setLoading] = useState(true)

  // Dialog / Modal states
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const [selectedBarang, setSelectedBarang] = useState<Barang | null>(null)
  const [purchaseHistory, setPurchaseHistory] = useState<PurchaseHistoryItem[]>([])
  const [loadingHistory, setLoadingHistory] = useState(false)

  // Outlet form states
  const [isOutletModalOpen, setIsOutletModalOpen] = useState(false)
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null) // null means creating

  // Edit Pembelian state
  const [isEditPembelianOpen, setIsEditPembelianOpen] = useState(false)
  const [selectedPurchaseItem, setSelectedPurchaseItem] = useState<PurchaseHistoryItem | null>(null)

  // react-hook-form setups
  const { register: registerOutlet, handleSubmit: handleSubmitOutlet, setValue: setValueOutlet, reset: resetOutlet, formState: { errors: errorsOutlet } } = useForm<OutletFormValues>({
    resolver: zodResolver(outletSchema),
    defaultValues: { nama_outlet: '', nomor_telepon: '' }
  })

  const { register: registerPembelian, control: controlPembelian, handleSubmit: handleSubmitPembelian, setValue: setValuePembelian, formState: { errors: errorsPembelian } } = useForm<EditPembelianFormValues>({
    resolver: zodResolver(editPembelianSchema),
    defaultValues: { tanggal_transaksi: '', jumlah: 0, harga_kulakan: 0, harga_jual: 0 }
  })

  // Loaders
  const loadBarang = useCallback(async (query = '') => {
    setLoading(true)
    const res = await barangService.getAll(query)
    if (res.success && res.data) {
      setBarangList(res.data)
    } else {
      toast.error(res.message)
    }
    setLoading(false)
  }, [toast])

  const loadOutlets = useCallback(async (query = '') => {
    setLoading(true)
    const res = await outletService.getAll(query)
    if (res.success && res.data) {
      setOutletList(res.data)
    } else {
      toast.error(res.message)
    }
    setLoading(false)
  }, [toast])

  useEffect(() => {
    if (activeTab === 'barang') {
      loadBarang(debouncedSearchBarang)
    } else {
      loadOutlets(debouncedSearchOutlet)
    }
  }, [activeTab, debouncedSearchBarang, debouncedSearchOutlet, loadBarang, loadOutlets])

  // Delete Actions
  const handleDeleteBarang = async (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus barang "${name}"?`)) {
      const res = await barangService.delete(id)
      if (res.success) {
        toast.success(res.message)
        loadBarang(debouncedSearchBarang)
      } else {
        toast.error(res.message)
      }
    }
  }

  const handleDeleteOutlet = async (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus outlet "${name}"?`)) {
      const res = await outletService.delete(id)
      if (res.success) {
        toast.success(res.message)
        loadOutlets(debouncedSearchOutlet)
      } else {
        toast.error(res.message)
      }
    }
  }

  // Purchase History Modal
  const openHistory = async (barang: Barang) => {
    setSelectedBarang(barang)
    setIsHistoryOpen(true)
    setLoadingHistory(true)
    const res = await barangService.getPurchaseHistory(barang.id)
    if (res.success && res.data) {
      setPurchaseHistory(res.data)
    } else {
      toast.error(res.message)
    }
    setLoadingHistory(false)
  }

  // Delete purchase item from history
  const handleDeletePurchase = async (itemId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus transaksi pembelian ini? Aksi ini akan mempengaruhi stok gudang.')) {
      const res = await pembelianService.deleteItem(itemId)
      if (res.success) {
        toast.success(res.message)
        // Refresh history & barang list
        if (selectedBarang) {
          openHistory(selectedBarang)
          loadBarang(debouncedSearchBarang)
        }
      } else {
        toast.error(res.message)
      }
    }
  }

  // Open Edit Purchase Item Modal
  const openEditPembelian = (item: PurchaseHistoryItem) => {
    setSelectedPurchaseItem(item)
    setValuePembelian('tanggal_transaksi', item.tanggal_transaksi)
    setValuePembelian('jumlah', item.jumlah)
    setValuePembelian('harga_kulakan', item.harga_kulakan * item.jumlah) // Set as total price
    setValuePembelian('harga_jual', item.harga_jual)
    setIsEditPembelianOpen(true)
  }

  const onSavePembelian = async (values: EditPembelianFormValues) => {
    if (!selectedPurchaseItem) return
    // Calculate unit price from total price
    const unitHargaBeli = values.harga_kulakan / values.jumlah
    const res = await pembelianService.updateItem(selectedPurchaseItem.id, {
      ...values,
      harga_kulakan: unitHargaBeli
    })
    if (res.success) {
      toast.success(res.message)
      setIsEditPembelianOpen(false)
      // Refresh
      if (selectedBarang) {
        openHistory(selectedBarang)
        loadBarang(debouncedSearchBarang)
      }
    } else {
      toast.error(res.message)
    }
  }

  // Outlet Modal Actions
  const openOutletModal = (outlet: Outlet | null) => {
    setSelectedOutlet(outlet)
    if (outlet) {
      setValueOutlet('nama_outlet', outlet.nama_outlet)
      setValueOutlet('nomor_telepon', outlet.nomor_telepon || '')
    } else {
      resetOutlet()
    }
    setIsOutletModalOpen(true)
  }

  const onSaveOutlet = async (values: OutletFormValues) => {
    let res
    const mappedValues = {
      nama_outlet: values.nama_outlet,
      nomor_telepon: values.nomor_telepon ?? null
    }
    if (selectedOutlet) {
      res = await outletService.update(selectedOutlet.id, mappedValues)
    } else {
      res = await outletService.create(mappedValues)
    }

    if (res.success) {
      toast.success(res.message)
      setIsOutletModalOpen(false)
      loadOutlets(debouncedSearchOutlet)
    } else {
      toast.error(res.message)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* TABS NAVIGATOR */}
      <div className="flex bg-white rounded-xl border border-gray-100 p-1 w-full max-w-sm">
        <button
          onClick={() => setActiveTab('barang')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'barang'
              ? 'bg-blue-55 text-blue-600 shadow-sm'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Package size={16} />
          Barang
        </button>
        <button
          onClick={() => setActiveTab('outlet')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'outlet'
              ? 'bg-blue-55 text-blue-600 shadow-sm'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Building size={16} />
          Outlet
        </button>
      </div>

      {/* SEARCH AND ACTIONS */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        <div className="relative flex-1 max-w-md">
          {activeTab === 'barang' ? (
            <>
              <Input
                type="text"
                placeholder="Cari nama barang..."
                value={searchBarang}
                onChange={(e) => setSearchBarang(e.target.value)}
                className="pl-10"
              />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={16} />
            </>
          ) : (
            <>
              <Input
                type="text"
                placeholder="Cari nama outlet..."
                value={searchOutlet}
                onChange={(e) => setSearchOutlet(e.target.value)}
                className="pl-10"
              />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={16} />
            </>
          )}
        </div>

        {activeTab === 'barang' ? (
          <Button
            onClick={() => navigate('/transaksi?tab=pembelian')}
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            Tambah Barang
          </Button>
        ) : (
          <Button
            onClick={() => openOutletModal(null)}
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            Tambah Outlet
          </Button>
        )}
      </div>

      {/* DATA VIEW CONTAINER */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      ) : activeTab === 'barang' ? (
        barangList.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-10 flex flex-col items-center gap-3 text-center">
            <Package size={48} className="text-gray-300 animate-bounce" />
            <p className="text-sm font-semibold text-gray-600">Belum ada barang.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/transaksi?tab=pembelian')}
            >
              Tambah Barang Baru
            </Button>
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Barang</TableHead>
                    <TableHead>Harga Jual</TableHead>
                    <TableHead>Stok Saat Ini</TableHead>
                    <TableHead>Stok Minimum</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {barangList.map((barang) => {
                    const isLowStock = barang.stok_saat_ini <= barang.stok_minimum
                    return (
                      <TableRow key={barang.id}>
                        <TableCell className="font-semibold text-gray-800">{barang.nama_barang}</TableCell>
                        <TableCell className="font-medium text-slate-600">{formatRupiah(barang.harga_jual)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={`font-bold ${isLowStock ? 'text-red-500' : 'text-gray-800'}`}>
                              {barang.stok_saat_ini}
                            </span>
                            {isLowStock && (
                              <Badge variant="danger" className="text-[10px]">
                                Menipis
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-500 font-medium">{barang.stok_minimum}</TableCell>
                        <TableCell className="text-right flex items-center justify-end gap-2.5">
                          <button
                            onClick={() => openHistory(barang)}
                            title="Edit / Riwayat Pembelian"
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer transition-colors"
                          >
                            <History size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteBarang(barang.id, barang.nama_barang)}
                            title="Hapus"
                            className="p-1.5 text-red-500 hover:bg-red-55/10 rounded-lg cursor-pointer transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>

            {/* MOBILE LIST */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {barangList.map((barang) => {
                const isLowStock = barang.stok_saat_ini <= barang.stok_minimum
                return (
                  <Card key={barang.id}>
                    <CardContent className="flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-gray-800 text-sm text-left">{barang.nama_barang}</h4>
                          <p className="text-xs text-gray-500 font-medium text-left">{formatRupiah(barang.harga_jual)}</p>
                        </div>
                        {isLowStock && (
                          <Badge variant="danger" className="text-[10px]">
                            Stok Menipis
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex justify-between text-xs font-semibold py-2 border-y border-gray-50">
                        <span className="text-gray-400">Stok: <span className={isLowStock ? 'text-red-500' : 'text-gray-700'}>{barang.stok_saat_ini}</span></span>
                        <span className="text-gray-400">Min. Stok: <span className="text-gray-700">{barang.stok_minimum}</span></span>
                      </div>

                      <div className="flex justify-end gap-3 mt-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openHistory(barang)}
                          className="flex items-center gap-1 text-xs px-2.5 py-1.5 h-auto rounded-lg"
                        >
                          <History size={12} />
                          Ubah / Riwayat
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteBarang(barang.id, barang.nama_barang)}
                          className="flex items-center gap-1 text-xs text-red-500 hover:text-red-650 hover:bg-red-50 px-2.5 py-1.5 h-auto rounded-lg"
                        >
                          <Trash2 size={12} />
                          Hapus
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </>
        )
      ) : outletList.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-10 flex flex-col items-center gap-3 text-center">
          <Building size={48} className="text-gray-300 animate-bounce" />
          <p className="text-sm font-semibold text-gray-600">Belum ada outlet.</p>
          <Button variant="outline" size="sm" onClick={() => openOutletModal(null)}>
            Tambah Outlet Baru
          </Button>
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Outlet</TableHead>
                  <TableHead>Nomor Telepon</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {outletList.map((outlet) => (
                  <TableRow key={outlet.id}>
                    <TableCell className="font-semibold text-gray-800">{outlet.nama_outlet}</TableCell>
                    <TableCell className="text-gray-500 font-medium">{outlet.nomor_telepon || '-'}</TableCell>
                    <TableCell className="text-right flex items-center justify-end gap-2.5">
                      <button
                        onClick={() => openOutletModal(outlet)}
                        title="Ubah"
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteOutlet(outlet.id, outlet.nama_outlet)}
                        title="Hapus"
                        className="p-1.5 text-red-500 hover:bg-red-55/10 rounded-lg cursor-pointer transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* MOBILE LIST */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {outletList.map((outlet) => (
              <Card key={outlet.id}>
                <CardContent className="flex flex-col gap-3">
                  <div className="text-left">
                    <h4 className="font-bold text-gray-800 text-sm">{outlet.nama_outlet}</h4>
                    <p className="text-xs text-gray-550 mt-0.5">Tlp: {outlet.nomor_telepon || '-'}</p>
                  </div>
                  <div className="flex justify-end gap-3 border-t border-gray-50 pt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openOutletModal(outlet)}
                      className="flex items-center gap-1 text-xs px-2.5 py-1.5 h-auto rounded-lg"
                    >
                      <Edit size={12} />
                      Ubah
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteOutlet(outlet.id, outlet.nama_outlet)}
                      className="flex items-center gap-1 text-xs text-red-500 hover:text-red-650 hover:bg-red-50 px-2.5 py-1.5 h-auto rounded-lg"
                    >
                      <Trash2 size={12} />
                      Hapus
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* 1. DIALOG: RIWAYAT PEMBELIAN BARANG */}
      <Dialog isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)}>
        <DialogHeader>
          <DialogTitle>Riwayat Pembelian: {selectedBarang?.nama_barang}</DialogTitle>
          <DialogClose onClose={() => setIsHistoryOpen(false)} />
        </DialogHeader>
        <DialogContent className="max-h-[60vh] overflow-y-auto">
          {loadingHistory ? (
            <div className="flex flex-col gap-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : purchaseHistory.length === 0 ? (
            <div className="text-center py-6 text-gray-400">
              Belum ada riwayat pembelian untuk barang ini.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2.5">
                <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={16} />
                <p className="text-[11px] text-amber-800 font-medium leading-relaxed text-left">
                  Pembelian yang stoknya telah digunakan di transaksi penjualan tidak dapat diubah atau dihapus untuk menjaga konsistensi FIFO.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                {purchaseHistory.map((item) => (
                  <div key={item.id} className="border border-gray-100 rounded-xl p-4 flex flex-col gap-3 bg-slate-50/50">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-1 text-gray-500">
                        <Calendar size={12} />
                        <span className="font-semibold">{item.tanggal_transaksi}</span>
                      </div>
                      {item.batch_used ? (
                        <Badge variant="warning" className="text-[9px]">Stok Terpakai (FIFO)</Badge>
                      ) : (
                        <Badge variant="success" className="text-[9px]">Stok Utuh</Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs py-2 border-y border-gray-100">
                      <div>
                        <p className="text-gray-450 text-[10px] uppercase font-semibold text-left">Jumlah</p>
                        <p className="font-bold text-gray-800 text-left">{item.jumlah}</p>
                      </div>
                      <div>
                        <p className="text-gray-450 text-[10px] uppercase font-semibold text-left">Harga Kuli</p>
                        <p className="font-bold text-gray-800 text-left">{formatRupiah(item.harga_kulakan)}</p>
                      </div>
                      <div>
                        <p className="text-gray-450 text-[10px] uppercase font-semibold text-left">Total</p>
                        <p className="font-bold text-gray-800 text-left">{formatRupiah(item.total)}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="text-[10px] text-gray-500 font-medium">
                        Harga Jual Transaksi: <span className="font-bold text-gray-700">{formatRupiah(item.harga_jual)}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={item.batch_used}
                          onClick={() => openEditPembelian(item)}
                          className="flex items-center gap-1 text-xs px-2.5 py-1.5 h-auto rounded-lg"
                        >
                          <Edit size={11} />
                          Ubah
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={item.batch_used}
                          onClick={() => handleDeletePurchase(item.id)}
                          className="flex items-center gap-1 text-xs text-red-500 hover:text-red-650 hover:bg-red-50 px-2.5 py-1.5 h-auto rounded-lg disabled:text-gray-300"
                        >
                          <Trash2 size={11} />
                          Hapus
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setIsHistoryOpen(false)}>Tutup</Button>
        </DialogFooter>
      </Dialog>

      {/* 2. DIALOG: EDIT TRANSAKSI PEMBELIAN */}
      <Dialog isOpen={isEditPembelianOpen} onClose={() => setIsEditPembelianOpen(false)}>
        <DialogHeader>
          <DialogTitle>Ubah Transaksi Pembelian</DialogTitle>
          <DialogClose onClose={() => setIsEditPembelianOpen(false)} />
        </DialogHeader>
        <form onSubmit={handleSubmitPembelian(onSavePembelian)}>
          <DialogContent className="flex flex-col gap-4 text-left">
            <Input
              type="date"
              label="Tanggal Transaksi"
              error={errorsPembelian.tanggal_transaksi?.message}
              {...registerPembelian('tanggal_transaksi')}
            />
            <Input
              type="number"
              label="Jumlah"
              placeholder="Jumlah barang"
              error={errorsPembelian.jumlah?.message}
              {...registerPembelian('jumlah', { valueAsNumber: true })}
            />
            <Controller
              name="harga_kulakan"
              control={controlPembelian}
              render={({ field }) => (
                <CurrencyInput
                  label="Total Harga Beli (Kulakan)"
                  value={field.value}
                  onChange={field.onChange}
                  error={errorsPembelian.harga_kulakan?.message}
                />
              )}
            />
            <Controller
              name="harga_jual"
              control={controlPembelian}
              render={({ field }) => (
                <CurrencyInput
                  label="Harga Jual"
                  value={field.value}
                  onChange={field.onChange}
                  error={errorsPembelian.harga_jual?.message}
                />
              )}
            />
          </DialogContent>
          <DialogFooter>
            <Button variant="secondary" type="button" onClick={() => setIsEditPembelianOpen(false)}>Batal</Button>
            <Button type="submit">Simpan</Button>
          </DialogFooter>
        </form>
      </Dialog>

      {/* 3. DIALOG: CREATE / EDIT OUTLET */}
      <Dialog isOpen={isOutletModalOpen} onClose={() => setIsOutletModalOpen(false)}>
        <DialogHeader>
          <DialogTitle>{selectedOutlet ? 'Ubah Outlet' : 'Tambah Outlet Baru'}</DialogTitle>
          <DialogClose onClose={() => setIsOutletModalOpen(false)} />
        </DialogHeader>
        <form onSubmit={handleSubmitOutlet(onSaveOutlet)}>
          <DialogContent className="flex flex-col gap-4">
            <Input
              type="text"
              label="Nama Outlet"
              placeholder="Contoh: Toko Berkah Utama"
              error={errorsOutlet.nama_outlet?.message}
              {...registerOutlet('nama_outlet')}
            />
            <Input
              type="text"
              label="Nomor Telepon"
              placeholder="Contoh: 08123456789"
              error={errorsOutlet.nomor_telepon?.message}
              {...registerOutlet('nomor_telepon')}
            />
          </DialogContent>
          <DialogFooter>
            <Button variant="secondary" type="button" onClick={() => setIsOutletModalOpen(false)}>Batal</Button>
            <Button type="submit">Simpan</Button>
          </DialogFooter>
        </form>
      </Dialog>
    </div>
  )
}
