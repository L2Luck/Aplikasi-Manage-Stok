import React, { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useReactToPrint } from 'react-to-print'
import { laporanService } from '@/features/laporan/services/laporanService'
import type { SalesReportRow, LoadinganRow } from '@/features/laporan/services/laporanService'
import { outletService } from '@/features/outlet/services/outletService'
import type { Outlet } from '@/features/outlet/types/outletType'
import { penjualanService } from '@/features/penjualan/services/penjualanService'
import { PreviewNotaDialog } from '@/features/penjualan/components/PreviewNotaDialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { formatRupiah } from '@/utils/currency'
import { useToast } from '@/hooks/useToast'
import {
  FileText,
  Truck,
  Printer,
  AlertCircle,
  Eye
} from 'lucide-react'

export const LaporanPage: React.FC = () => {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'penjualan'

  const today = new Date().toISOString().split('T')[0]

  // Tab 1: Sales Report States
  const [salesStartDate, setSalesStartDate] = useState(today)
  const [salesEndDate, setSalesEndDate] = useState(today)
  const [salesData, setSalesData] = useState<SalesReportRow[]>([])
  const [salesLoading, setSalesLoading] = useState(false)

  // Tab 2: Loadingan States
  const [loadinganDate, setLoadinganDate] = useState(today)
  const [outlets, setOutlets] = useState<Outlet[]>([])
  const [selectedOutletId, setSelectedOutletId] = useState('all')
  const [loadinganData, setLoadinganData] = useState<LoadinganRow[]>([])
  const [loadinganLoading, setLoadinganLoading] = useState(false)

  // Invoice Preview States
  const [selectedNota, setSelectedNota] = useState<any | null>(null)
  const [isNotaOpen, setIsNotaOpen] = useState(false)
  const [notaLoadingId, setNotaLoadingId] = useState<string | null>(null)

  // Print References (For react-to-print)
  const printSalesRef = useRef<HTMLDivElement>(null)
  const printLoadinganRef = useRef<HTMLDivElement>(null)

  const handleTabChange = (tabName: string) => {
    setSearchParams({ tab: tabName })
  }

  // Load Outlets on Mount
  useEffect(() => {
    const fetchOutlets = async () => {
      const res = await outletService.getAll()
      if (res.success && res.data) {
        setOutlets(res.data)
      }
    }
    fetchOutlets()
  }, [])

  // Fetch Sales Report
  const loadSalesReport = async () => {
    setSalesLoading(true)
    const res = await laporanService.getSalesReport(salesStartDate, salesEndDate)
    if (res.success && res.data) {
      setSalesData(res.data)
    } else {
      toast.error(res.message || 'Gagal mengambil laporan penjualan.')
    }
    setSalesLoading(false)
  }

  // Fetch Loadingan Report
  const loadLoadingan = async () => {
    setLoadinganLoading(true)
    const res = await laporanService.getLoadingan(loadinganDate, selectedOutletId)
    if (res.success && res.data) {
      setLoadinganData(res.data)
    } else {
      toast.error(res.message || 'Gagal mengambil laporan loadingan.')
    }
    setLoadinganLoading(false)
  }

  // Fetch data on parameters change
  useEffect(() => {
    if (activeTab === 'penjualan') {
      loadSalesReport()
    } else {
      loadLoadingan()
    }
  }, [activeTab, salesStartDate, salesEndDate, loadinganDate, selectedOutletId])

  // Open single invoice preview
  const handleViewInvoice = async (penjualanId: string) => {
    setNotaLoadingId(penjualanId)
    const res = await penjualanService.getById(penjualanId)
    if (res.success && res.data) {
      setSelectedNota(res.data)
      setIsNotaOpen(true)
    } else {
      toast.error(res.message || 'Gagal mengambil detail nota.')
    }
    setNotaLoadingId(null)
  }

  // Printing configurations
  const handlePrintSales = useReactToPrint({
    contentRef: printSalesRef,
    documentTitle: `Laporan_Penjualan_${salesStartDate}_s.d_${salesEndDate}`
  })

  const handlePrintLoadingan = useReactToPrint({
    contentRef: printLoadinganRef,
    documentTitle: `Laporan_Loadingan_${loadinganDate}`
  })



  // Aggregate metrics
  const totalSalesNominal = salesData.reduce((sum, item) => sum + Number(item.total_penjualan), 0)
  const totalLoadinganItems = loadinganData.reduce((sum, item) => sum + Number(item.jumlah), 0)
  const selectedOutletName = selectedOutletId === 'all'
    ? 'Semua Outlet'
    : outlets.find((o) => o.id === selectedOutletId)?.nama_outlet || 'Outlet Tidak Dikenal'

  // Format tanggal Indonesia
  const formatDateIndo = (dateStr: string) => {
    if (!dateStr) return '-'
    const d = new Date(dateStr)
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* PAGE HEADER */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Laporan & Distribusi</h2>
        <p className="text-xs text-gray-400 font-medium">Pantau omzet penjualan dan loadingan distribusi barang.</p>
      </div>

      {/* TABS SELECTOR */}
      <div className="flex bg-white rounded-xl border border-gray-100 p-1 w-full max-w-xs md:max-w-md mx-auto md:mx-0">
        <button
          onClick={() => handleTabChange('penjualan')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'penjualan'
              ? 'bg-blue-55 text-blue-600 shadow-sm'
              : 'text-gray-400 hover:text-gray-650'
          }`}
        >
          <FileText size={14} />
          Laporan Penjualan
        </button>
        <button
          onClick={() => handleTabChange('loadingan')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'loadingan'
              ? 'bg-blue-55 text-blue-600 shadow-sm'
              : 'text-gray-400 hover:text-gray-650'
          }`}
        >
          <Truck size={14} />
          Loadingan Distribusi
        </button>
      </div>

      {/* RENDER PAGES */}
      {activeTab === 'penjualan' ? (
        <div className="flex flex-col gap-6">
          {/* SALES FILTER CARD */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <Input
              type="date"
              label="Tanggal Mulai"
              value={salesStartDate}
              onChange={(e) => setSalesStartDate(e.target.value)}
            />
            <Input
              type="date"
              label="Tanggal Akhir"
              value={salesEndDate}
              onChange={(e) => setSalesEndDate(e.target.value)}
            />
            <div className="flex gap-2 w-full col-span-1 md:col-span-2 justify-end">
              <Button
                variant="secondary"
                onClick={handlePrintSales}
                disabled={salesData.length === 0}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl cursor-pointer font-bold text-xs"
              >
                <Printer size={14} />
                Cetak
              </Button>
            </div>
          </div>

          {/* SALES METRICS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="border-l-4 border-l-blue-500 shadow-sm">
              <CardContent className="p-4 flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Penjualan</span>
                <span className="text-lg font-black text-slate-800">{formatRupiah(totalSalesNominal)}</span>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-slate-700 shadow-sm">
              <CardContent className="p-4 flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Jumlah Transaksi</span>
                <span className="text-lg font-black text-slate-800">{salesData.length} Nota</span>
              </CardContent>
            </Card>
          </div>

          {/* SALES TABLE */}
          {salesLoading ? (
            <div className="flex flex-col gap-2 w-full animate-pulse">
              <div className="h-10 bg-slate-100 rounded-xl"></div>
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-14 bg-slate-100 rounded-xl"></div>
              ))}
            </div>
          ) : salesData.length === 0 ? (
            <Card className="border-dashed border-gray-200">
              <CardContent className="p-8 flex flex-col items-center justify-center text-gray-400 gap-2 text-center text-xs font-semibold">
                <AlertCircle size={32} className="text-gray-300" />
                Tidak ditemukan transaksi penjualan untuk periode ini.
              </CardContent>
            </Card>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12 text-center">No</TableHead>
                  <TableHead>No. Nota</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Outlet</TableHead>
                  <TableHead className="text-right">Total Penjualan</TableHead>
                  <TableHead className="w-24 text-center">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesData.map((row, index) => (
                  <TableRow key={row.penjualan_id}>
                    <TableCell className="text-center font-medium text-gray-400">{index + 1}</TableCell>
                    <TableCell className="font-bold text-slate-800">{row.nomor_nota}</TableCell>
                    <TableCell className="font-medium text-slate-600">{row.tanggal_transaksi}</TableCell>
                    <TableCell className="font-bold text-slate-800">{row.outlet}</TableCell>
                    <TableCell className="text-right font-extrabold text-blue-600">
                      {formatRupiah(row.total_penjualan)}
                    </TableCell>
                    <TableCell className="text-center">
                      <button
                        onClick={() => handleViewInvoice(row.penjualan_id)}
                        disabled={notaLoadingId === row.penjualan_id}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-2 py-1 rounded-lg border border-blue-100 transition-all cursor-pointer disabled:opacity-50"
                      >
                        <Eye size={12} />
                        {notaLoadingId === row.penjualan_id ? 'Memuat' : 'Lihat'}
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* LOADINGAN FILTER CARD */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <Input
              type="date"
              label="Tanggal Pengiriman"
              value={loadinganDate}
              onChange={(e) => setLoadinganDate(e.target.value)}
            />
            <div className="flex flex-col gap-1.5 w-full text-left col-span-1">
              <label className="text-xs font-semibold text-gray-600 tracking-wide">
                Filter Outlet
              </label>
              <select
                value={selectedOutletId}
                onChange={(e) => setSelectedOutletId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              >
                <option value="all">Semua Outlet (Total Distribusi)</option>
                {outlets.map((o) => (
                  <option key={o.id} value={o.id}>{o.nama_outlet}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 w-full col-span-1 md:col-span-2 justify-end">
              <Button
                variant="secondary"
                onClick={handlePrintLoadingan}
                disabled={loadinganData.length === 0}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl cursor-pointer font-bold text-xs"
              >
                <Printer size={14} />
                Cetak
              </Button>
            </div>
          </div>

          {/* LOADINGAN METRICS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="border-l-4 border-l-indigo-500 shadow-sm">
              <CardContent className="p-4 flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Kuantitas Muat</span>
                <span className="text-lg font-black text-slate-800">{totalLoadinganItems} Pcs / Unit</span>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-slate-700 shadow-sm">
              <CardContent className="p-4 flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Kategori Barang Unik</span>
                <span className="text-lg font-black text-slate-800">{loadinganData.length} Kategori</span>
              </CardContent>
            </Card>
          </div>

          {/* LOADINGAN TABLE */}
          {loadinganLoading ? (
            <div className="flex flex-col gap-2 w-full animate-pulse">
              <div className="h-10 bg-slate-100 rounded-xl"></div>
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-14 bg-slate-100 rounded-xl"></div>
              ))}
            </div>
          ) : loadinganData.length === 0 ? (
            <Card className="border-dashed border-gray-200">
              <CardContent className="p-8 flex flex-col items-center justify-center text-gray-400 gap-2 text-center text-xs font-semibold">
                <AlertCircle size={32} className="text-gray-300" />
                Tidak ditemukan data loadingan distribusi barang untuk tanggal ini.
              </CardContent>
            </Card>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12 text-center">No</TableHead>
                  <TableHead>Nama Barang</TableHead>
                  {selectedOutletId === 'all' && <TableHead>Tujuan Outlet</TableHead>}
                  <TableHead className="text-center w-36">Kuantitas Terjual</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loadinganData.map((row, index) => (
                  <TableRow key={`${row.barang_id}-${row.outlet_id}`}>
                    <TableCell className="text-center font-medium text-gray-400">{index + 1}</TableCell>
                    <TableCell className="font-bold text-slate-800">{row.nama_barang}</TableCell>
                    {selectedOutletId === 'all' && (
                      <TableCell className="font-bold text-slate-700 bg-slate-50/50 px-3 py-1 rounded-lg text-xs">
                        {row.outlet}
                      </TableCell>
                    )}
                    <TableCell className="text-center font-extrabold text-blue-600">{row.jumlah} Unit</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      )}

      {/* OFF-SCREEN PRINTABLE CONTAINERS */}
      {/* 1. Laporan Penjualan printable sheet */}
      <div className="absolute left-[-9999px] top-[-9999px] print:static">
        <div ref={printSalesRef} className="w-[8.27in] bg-white p-8 text-slate-800 font-sans flex flex-col gap-6 text-left print-page-a4">
          <div className="flex flex-col gap-1 border-b pb-4">
            <h1 className="text-xl font-bold uppercase tracking-tight">Laporan Rekapitulasi Penjualan</h1>
            <p className="text-xs text-gray-500 font-medium">Sistem Monitoring Penjualan & Keuangan</p>
            <div className="flex justify-between items-center text-xs text-gray-400 mt-2">
              <span>Periode: <strong className="text-slate-700">{formatDateIndo(salesStartDate)}</strong> s/d <strong className="text-slate-700">{formatDateIndo(salesEndDate)}</strong></span>
              <span>Dicetak: {formatDateIndo(today)}</span>
            </div>
          </div>

          <table className="w-full text-xs text-left border-collapse border border-slate-200">
            <thead>
              <tr className="bg-slate-100 text-slate-700 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <th className="border border-slate-200 p-2.5 text-center w-10">No</th>
                <th className="border border-slate-200 p-2.5">No. Nota</th>
                <th className="border border-slate-200 p-2.5">Tanggal</th>
                <th className="border border-slate-200 p-2.5">Outlet</th>
                <th className="border border-slate-200 p-2.5 text-right">Total Penjualan</th>
              </tr>
            </thead>
            <tbody>
              {salesData.map((row, index) => (
                <tr key={row.penjualan_id} className="border-b border-slate-100">
                  <td className="border border-slate-200 p-2.5 text-center text-gray-400">{index + 1}</td>
                  <td className="border border-slate-200 p-2.5 font-bold">{row.nomor_nota}</td>
                  <td className="border border-slate-200 p-2.5">{row.tanggal_transaksi}</td>
                  <td className="border border-slate-200 p-2.5 font-bold">{row.outlet}</td>
                  <td className="border border-slate-200 p-2.5 text-right font-bold">{formatRupiah(row.total_penjualan)}</td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold border-t-2 border-slate-300 text-slate-800">
                <td colSpan={4} className="border border-slate-200 p-3 text-right text-xs uppercase tracking-wide">Total Rekap Penjualan:</td>
                <td className="border border-slate-200 p-3 text-right text-sm text-blue-600">{formatRupiah(totalSalesNominal)}</td>
              </tr>
            </tbody>
          </table>

          <div className="flex justify-between items-center mt-12 text-[10px] text-gray-400 border-t pt-4">
            <span>Paraf Pemilik</span>
            <span>( .................................................. )</span>
          </div>
        </div>
      </div>

      {/* 2. Laporan Loadingan printable sheet */}
      <div className="absolute left-[-9999px] top-[-9999px] print:static">
        <div ref={printLoadinganRef} className="w-[8.27in] bg-white p-8 text-slate-800 font-sans flex flex-col gap-6 text-left print-page-a4">
          <div className="flex flex-col gap-1 border-b pb-4">
            <h1 className="text-xl font-bold uppercase tracking-tight">Laporan Loadingan (Distribusi Kiriman)</h1>
            <p className="text-xs text-gray-500 font-medium">Sistem Monitoring Penjualan & Keuangan</p>
            <div className="flex justify-between items-center text-xs text-gray-400 mt-2">
              <span className="flex flex-col gap-0.5">
                <span>Tanggal Distribusi: <strong className="text-slate-700">{formatDateIndo(loadinganDate)}</strong></span>
                <span>Tujuan Outlet: <strong className="text-slate-700">{selectedOutletName}</strong></span>
              </span>
              <span>Dicetak: {formatDateIndo(today)}</span>
            </div>
          </div>

          <table className="w-full text-xs text-left border-collapse border border-slate-200">
            <thead>
              <tr className="bg-slate-100 text-slate-700 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                <th className="border border-slate-200 p-2.5 text-center w-10">No</th>
                <th className="border border-slate-200 p-2.5">Nama Barang</th>
                {selectedOutletId === 'all' && <th className="border border-slate-200 p-2.5">Tujuan Outlet</th>}
                <th className="border border-slate-200 p-2.5 text-center w-32">Kuantitas Muat</th>
              </tr>
            </thead>
            <tbody>
              {loadinganData.map((row, index) => (
                <tr key={`${row.barang_id}-${row.outlet_id}`} className="border-b border-slate-100">
                  <td className="border border-slate-200 p-2.5 text-center text-gray-400">{index + 1}</td>
                  <td className="border border-slate-200 p-2.5 font-bold">{row.nama_barang}</td>
                  {selectedOutletId === 'all' && <td className="border border-slate-200 p-2.5 font-medium">{row.outlet}</td>}
                  <td className="border border-slate-200 p-2.5 text-center font-bold text-blue-600">{row.jumlah} Unit</td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold border-t-2 border-slate-300 text-slate-800">
                <td colSpan={selectedOutletId === 'all' ? 3 : 2} className="border border-slate-200 p-3 text-right text-xs uppercase tracking-wide">Total Muatan:</td>
                <td className="border border-slate-200 p-3 text-center text-sm text-blue-600">{totalLoadinganItems} Pcs</td>
              </tr>
            </tbody>
          </table>

          <div className="flex justify-between items-center mt-12 text-[10px] text-gray-400 border-t pt-4">
            <span>Paraf Kurir / Driver</span>
            <span>( .................................................. )</span>
          </div>
        </div>
      </div>

      {/* INVOICE DIALOG PREVIEW */}
      {selectedNota && (
        <PreviewNotaDialog
          isOpen={isNotaOpen}
          onClose={() => {
            setIsNotaOpen(false)
            setSelectedNota(null)
          }}
          nota={selectedNota}
        />
      )}
    </div>
  )
}
