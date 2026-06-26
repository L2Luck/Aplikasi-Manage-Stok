import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { PembelianForm } from '@/features/pembelian/components/PembelianForm'
import { PenjualanForm } from '@/features/penjualan/components/PenjualanForm'
import { PengeluaranForm } from '@/features/pengeluaran/components/PengeluaranForm'
import { ShoppingBag, ArrowLeftRight, CreditCard } from 'lucide-react'

export const TransaksiPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'pembelian'

  const handleTabChange = (tabName: string) => {
    setSearchParams({ tab: tabName })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* TABS NAVIGATOR */}
      <div className="flex bg-white rounded-xl border border-gray-100 p-1 w-full max-w-md mx-auto">
        <button
          onClick={() => handleTabChange('pembelian')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[10px] md:text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'pembelian'
              ? 'bg-blue-55 text-blue-600 shadow-sm'
              : 'text-gray-400 hover:text-gray-650'
          }`}
        >
          <ShoppingBag size={14} />
          Pembelian (Masuk)
        </button>
        <button
          onClick={() => handleTabChange('penjualan')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[10px] md:text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'penjualan'
              ? 'bg-blue-55 text-blue-600 shadow-sm'
              : 'text-gray-400 hover:text-gray-650'
          }`}
        >
          <ArrowLeftRight size={14} />
          Penjualan (Keluar)
        </button>
        <button
          onClick={() => handleTabChange('pengeluaran')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[10px] md:text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'pengeluaran'
              ? 'bg-blue-55 text-blue-600 shadow-sm'
              : 'text-gray-400 hover:text-gray-650'
          }`}
        >
          <CreditCard size={14} />
          Pengeluaran
        </button>
      </div>

      {/* RENDER ACTIVE FORM */}
      <div className="w-full">
        {activeTab === 'pembelian' && <PembelianForm />}
        {activeTab === 'penjualan' && <PenjualanForm />}
        {activeTab === 'pengeluaran' && <PengeluaranForm />}
      </div>
    </div>
  )
}
