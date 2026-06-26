import React, { useState, useEffect } from 'react'
import { dashboardService } from '@/features/dashboard/services/dashboardService'
import type { DashboardData } from '@/features/dashboard/types/dashboardType'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { formatRupiah } from '@/utils/currency'
import { useToast } from '@/hooks/useToast'
import {
  Package,
  Warehouse,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Briefcase,
  Coins,
  AlertCircle,
  RefreshCw,
  ChevronRight
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts'

export const DashboardPage: React.FC = () => {
  const toast = useToast()
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const now = new Date()
  const [selectedMonth, setSelectedMonth] = useState(String(now.getMonth() + 1).padStart(2, '0'))
  const [selectedYear, setSelectedYear] = useState(now.getFullYear().toString())

  const fetchDashboardData = async (isSilent = false, y = selectedYear, m = selectedMonth) => {
    if (!isSilent) setLoading(true)
    else setRefreshing(true)

    const res = await dashboardService.getDashboardData(y, m)
    if (res.success && res.data) {
      setData(res.data)
    } else {
      toast.error(res.message || 'Gagal mengambil data dashboard.')
    }

    setLoading(false)
    setRefreshing(false)
  }

  useEffect(() => {
    const isSilent = data !== null
    fetchDashboardData(isSilent, selectedYear, selectedMonth)
  }, [selectedYear, selectedMonth])

  if (loading) {
    return (
      <div className="flex flex-col gap-6 p-1 md:p-4 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex justify-between items-center h-10 w-full bg-slate-100 rounded-xl mb-2"></div>
        {/* Metric Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-28 bg-slate-100 border border-slate-200/50 rounded-2xl"></div>
          ))}
        </div>
        {/* Lower Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 h-96 bg-slate-100 border border-slate-200/50 rounded-2xl"></div>
          <div className="lg:col-span-2 h-96 bg-slate-100 border border-slate-200/50 rounded-2xl"></div>
        </div>
      </div>
    )
  }

  const metrics = [
    {
      title: 'Total Jenis Barang',
      value: data?.totalBarang || 0,
      icon: Package,
      format: (val: number) => `${val} Item`,
      gradient: 'from-blue-500 to-indigo-600',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50 border-indigo-100'
    },
    {
      title: 'Modal Gudang (FIFO)',
      value: data?.nilaiModalGudang || 0,
      icon: Warehouse,
      format: (val: number) => formatRupiah(val),
      gradient: 'from-slate-700 to-slate-900',
      textColor: 'text-slate-700',
      bgColor: 'bg-slate-50 border-slate-200'
    },
    {
      title: 'Potensi Penjualan',
      value: data?.potensiPenjualan || 0,
      icon: TrendingUp,
      format: (val: number) => formatRupiah(val),
      gradient: 'from-emerald-500 to-teal-600',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50 border-emerald-100'
    },
    {
      title: 'Penjualan Hari Ini',
      value: data?.penjualanHariIni || 0,
      icon: DollarSign,
      format: (val: number) => formatRupiah(val),
      gradient: 'from-sky-500 to-blue-600',
      textColor: 'text-sky-600',
      bgColor: 'bg-sky-50 border-sky-100'
    },
    {
      title: 'Pengeluaran Hari Ini',
      value: data?.pengeluaranHariIni || 0,
      icon: TrendingDown,
      format: (val: number) => formatRupiah(val),
      gradient: 'from-rose-500 to-red-600',
      textColor: 'text-rose-600',
      bgColor: 'bg-rose-50 border-rose-100'
    },
    {
      title: 'Total Aset',
      value: data?.totalAset || 0,
      icon: Briefcase,
      format: (val: number) => formatRupiah(val),
      gradient: 'from-violet-500 to-purple-600',
      textColor: 'text-violet-600',
      bgColor: 'bg-violet-50 border-violet-100'
    },
    {
      title: 'Kekayaan Bersih',
      value: data?.kekayaanBersih || 0,
      icon: Coins,
      format: (val: number) => formatRupiah(val),
      gradient: 'from-amber-500 to-orange-600',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-50 border-amber-100'
    }
  ]

  // Custom tooltips for Recharts
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-md p-3 border border-gray-150 rounded-xl shadow-lg flex flex-col gap-1 text-left">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{payload[0].payload.nama_barang}</p>
          <p className="text-sm font-extrabold text-blue-600">{payload[0].value} Unit</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Ringkasan Bisnis</h2>
          <p className="text-xs text-gray-400 font-medium">Data real-time keuangan dan stok barang.</p>
        </div>
        <button
          onClick={() => fetchDashboardData(true)}
          disabled={refreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-xl transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw size={12} className={refreshing ? 'animate-spin' : ''} />
          {refreshing ? 'Memuat...' : 'Perbarui'}
        </button>
      </div>

      {/* METRIC CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, index) => {
          const Icon = m.icon
          return (
            <Card key={index} className="overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300">
              <CardContent className="p-5 flex flex-col justify-between h-28 relative">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{m.title}</span>
                    <span className="text-lg font-black text-slate-800 mt-1">{m.format(m.value)}</span>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${m.bgColor}`}>
                    <Icon size={16} className={m.textColor} />
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-2 border-t border-gray-50/50">
                  <span>Lihat Detail</span>
                  <ChevronRight size={10} className="text-gray-400" />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* GRAPH & TABLES SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* SALES CHART */}
        <Card className="lg:col-span-3 border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
              <div className="flex flex-col gap-1 text-left">
                <h3 className="text-sm font-bold text-gray-800">Top 10 Barang Terlaris</h3>
                <p className="text-[11px] text-gray-400 font-medium">10 produk dengan kuantitas penjualan terbanyak pada bulan terpilih.</p>
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="px-2.5 py-1.5 text-xs rounded-xl border border-gray-200 bg-white text-gray-700 focus:outline-none focus:border-blue-500 transition-all font-semibold"
                >
                  <option value="01">Januari</option>
                  <option value="02">Februari</option>
                  <option value="03">Maret</option>
                  <option value="04">April</option>
                  <option value="05">Mei</option>
                  <option value="06">Juni</option>
                  <option value="07">Juli</option>
                  <option value="08">Agustus</option>
                  <option value="09">September</option>
                  <option value="10">Oktober</option>
                  <option value="11">November</option>
                  <option value="12">Desember</option>
                </select>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="px-2.5 py-1.5 text-xs rounded-xl border border-gray-200 bg-white text-gray-700 focus:outline-none focus:border-blue-500 transition-all font-semibold"
                >
                  {[...Array(6)].map((_, i) => {
                    const y = (now.getFullYear() - 2 + i).toString()
                    return <option key={y} value={y}>{y}</option>
                  })}
                </select>
              </div>
            </div>

            <div className="h-[280px] w-full">
              {data && data.chartData && data.chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={data.chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis
                      type="number"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                      tickFormatter={(val) => `${val} Pcs`}
                    />
                    <YAxis
                      type="category"
                      dataKey="nama_barang"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 600 }}
                      tickFormatter={(val) => val.length > 14 ? val.substring(0, 12) + '..' : val}
                      width={80}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                    <Bar dataKey="jumlah" radius={[0, 8, 8, 0]} maxBarSize={20}>
                      {(data.chartData || []).map((_, i) => (
                        <Cell
                          key={`cell-${i}`}
                          fill={i === 0 ? 'url(#activeGrad)' : 'url(#defaultGrad)'}
                        />
                      ))}
                    </Bar>
                    <defs>
                      <linearGradient id="defaultGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#60a5fa" />
                      </linearGradient>
                      <linearGradient id="activeGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#4f46e5" />
                        <stop offset="100%" stopColor="#818cf8" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400 text-xs">
                  Tidak ada data grafik barang terlaris untuk bulan terpilih.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* LOW STOCK ITEMS LIST */}
        <Card className="lg:col-span-2 border border-gray-100 shadow-sm self-stretch flex flex-col">
          <CardContent className="p-6 flex flex-col h-full">
            <div className="flex flex-col gap-1 mb-4 text-left">
              <h3 className="text-sm font-bold text-gray-800">Stok Menipis & Habis</h3>
              <p className="text-[11px] text-gray-400 font-medium">Barang dengan stok kurang dari atau sama dengan stok minimum.</p>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[300px] pr-1">
              {!data?.lowStockItems || data.lowStockItems.length === 0 ? (
                <div className="h-48 flex flex-col items-center justify-center text-gray-400 gap-2 border border-dashed border-gray-100 rounded-2xl text-xs font-semibold text-center mt-2">
                  <AlertCircle size={28} className="text-emerald-400" />
                  Stok aman! Tidak ada barang menipis.
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="px-3 py-2 text-[10px]">Barang</TableHead>
                      <TableHead className="px-3 py-2 text-[10px] text-center">Stok</TableHead>
                      <TableHead className="px-3 py-2 text-[10px] text-center">Min</TableHead>
                      <TableHead className="px-3 py-2 text-[10px] text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.lowStockItems.map((item) => {
                      const isOutOfStock = item.stok_saat_ini === 0
                      return (
                        <TableRow key={item.barang_id}>
                          <TableCell className="px-3 py-2.5 font-bold text-xs text-slate-800">
                            {item.nama_barang}
                          </TableCell>
                          <TableCell className="px-3 py-2.5 text-center font-bold text-xs text-slate-700">
                            {item.stok_saat_ini}
                          </TableCell>
                          <TableCell className="px-3 py-2.5 text-center font-medium text-xs text-gray-400">
                            {item.stok_minimum}
                          </TableCell>
                          <TableCell className="px-3 py-2.5 text-right">
                            <Badge variant={isOutOfStock ? 'danger' : 'warning'}>
                              {isOutOfStock ? 'Habis' : 'Menipis'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
