import React, { useRef } from 'react'
import { useReactToPrint } from 'react-to-print'
import { Dialog, DialogHeader, DialogTitle, DialogContent, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { formatRupiah } from '@/utils/currency'
import { Printer } from 'lucide-react'

interface PreviewNotaDialogProps {
  isOpen: boolean
  onClose: () => void
  nota: {
    id: string
    nomor_nota: string
    tanggal_transaksi: string
    total_penjualan: number
    master_outlet: {
      nama_outlet: string
      nomor_telepon: string | null
    }
    penjualan_items: {
      id: string
      jumlah: number
      harga_jual: number
      total: number
      master_barang: {
        nama_barang: string
      }
    }[]
  }
}

export const PreviewNotaDialog: React.FC<PreviewNotaDialogProps> = ({ isOpen, onClose, nota }) => {
  const a4Ref = useRef<HTMLDivElement>(null)
  const thermalRef = useRef<HTMLDivElement>(null)

  // react-to-print setup
  const handlePrintA4 = useReactToPrint({
    contentRef: a4Ref,
    documentTitle: `Nota_${nota.nomor_nota}`
  })

  const handlePrintThermal = useReactToPrint({
    contentRef: thermalRef,
    documentTitle: `Nota_Thermal_${nota.nomor_nota}`
  })



  return (
    <Dialog isOpen={isOpen} onClose={onClose}>
      <DialogHeader>
        <DialogTitle>Preview & Cetak Nota</DialogTitle>
        <DialogClose onClose={onClose} />
      </DialogHeader>

      <DialogContent className="max-h-[70vh] overflow-y-auto bg-gray-50/50 flex flex-col gap-4">
        {/* INVOICE PREVIEW CONTAINER CONTAINER */}
        <div className="flex flex-col gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 text-left uppercase tracking-wider">Tampilan Nota (A4)</p>
          
          {/* 1. A4 INVOICE TEMPLATE (REF) */}
          <div ref={a4Ref} className="bg-white p-8 text-slate-800 text-left font-sans print-page-a4" style={{ minWidth: '210mm', width: '100%', boxSizing: 'border-box' }}>
            {/* Invoice Header */}
            <div className="flex justify-between items-start border-b border-gray-200 pb-5">
              <div>
                <h1 className="text-xl font-extrabold text-blue-600 tracking-tight">TOKO BERKAH</h1>
                <p className="text-xs text-gray-500 font-medium mt-0.5">Sistem Manajemen Stok & Keuangan</p>
              </div>
              <div className="text-right">
                <h2 className="text-base font-bold text-gray-700">NOTA PENJUALAN</h2>
                <p className="text-xs text-gray-500 font-semibold mt-1">No: {nota.nomor_nota}</p>
                <p className="text-xs text-gray-500 mt-0.5">Tanggal: {nota.tanggal_transaksi}</p>
              </div>
            </div>

            {/* Billing Info */}
            <div className="my-6">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Tujuan Pengiriman / Pembeli:</p>
              <h3 className="text-sm font-bold text-gray-800 mt-1">{nota.master_outlet?.nama_outlet}</h3>
              {nota.master_outlet?.nomor_telepon && (
                <p className="text-xs text-gray-500 mt-0.5">Tlp: {nota.master_outlet.nomor_telepon}</p>
              )}
            </div>

            {/* Table Items */}
            <table className="w-full text-xs text-left border-collapse my-6">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 font-bold">
                  <th className="py-2.5">Nama Barang</th>
                  <th className="py-2.5 text-center">Jumlah</th>
                  <th className="py-2.5 text-right">Harga Satuan</th>
                  <th className="py-2.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {nota.penjualan_items.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 font-semibold text-gray-800">{item.master_barang?.nama_barang}</td>
                    <td className="py-3 text-center font-bold text-gray-700">{item.jumlah}</td>
                    <td className="py-3 text-right text-gray-600">{formatRupiah(item.harga_jual)}</td>
                    <td className="py-3 text-right font-bold text-gray-800">{formatRupiah(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Footer Summary */}
            <div className="flex justify-between items-start border-t border-gray-200 pt-5 mt-6">
              <div className="text-xs text-gray-400 font-medium">
                <p>Terima kasih atas kerja samanya.</p>
                <p className="mt-0.5">Harap simpan nota ini sebagai bukti transaksi resmi.</p>
              </div>
              <div className="text-right flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-gray-400">GRAND TOTAL:</span>
                <span className="text-base font-bold text-blue-600">
                  {formatRupiah(nota.total_penjualan)}
                </span>
              </div>
            </div>

            {/* Signatures Area */}
            <div className="flex justify-between items-center mt-12 text-xs">
              <div className="flex flex-col items-center">
                <p className="text-gray-400">Penerima / Outlet</p>
                <div className="h-16"></div>
                <p className="font-bold border-t border-gray-300 w-32 text-center pt-1">
                  ( {nota.master_outlet?.nama_outlet.substring(0, 15)} )
                </p>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-gray-400">Pemilik Toko</p>
                <div className="h-16"></div>
                <p className="font-bold border-t border-gray-300 w-32 text-center pt-1">
                  ( Toko Berkah )
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* HIDDEN THERMALreceipt (for react-to-print reference) */}
        <div className="hidden">
          <div ref={thermalRef} className="bg-white p-4 text-black font-mono" style={{ width: '58mm', fontSize: '9px', lineHeight: '1.2', boxSizing: 'border-box' }}>
            <div className="text-center font-bold text-xs">TOKO BERKAH</div>
            <div className="text-center text-[8px] mb-2">Stok & Keuangan</div>
            <div className="border-t border-dashed border-black my-1"></div>
            <div>Nota: {nota.nomor_nota}</div>
            <div>Tgl : {nota.tanggal_transaksi}</div>
            <div>Toko: {nota.master_outlet?.nama_outlet}</div>
            <div className="border-t border-dashed border-black my-1"></div>
            
            {/* List */}
            <div className="flex flex-col gap-1">
              {nota.penjualan_items.map((item) => (
                <div key={item.id} className="flex flex-col">
                  <div className="font-bold">{item.master_barang?.nama_barang}</div>
                  <div className="flex justify-between">
                    <span>  {item.jumlah} x {formatRupiah(item.harga_jual)}</span>
                    <span className="font-bold">{formatRupiah(item.total)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-black my-1"></div>
            <div className="flex justify-between font-bold text-[10px]">
              <span>TOTAL:</span>
              <span>{formatRupiah(nota.total_penjualan)}</span>
            </div>
            <div className="border-t border-dashed border-black my-1"></div>
            <div className="text-center text-[8px] mt-2">Terima Kasih</div>
          </div>
        </div>
      </DialogContent>

      <DialogFooter className="flex flex-col sm:flex-row gap-3">

        <Button variant="outline" onClick={handlePrintThermal} className="flex items-center gap-1.5">
          <Printer size={16} />
          Cetak Thermal (58mm)
        </Button>
        <Button onClick={handlePrintA4} className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white">
          <Printer size={16} />
          Cetak Nota (A4)
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
