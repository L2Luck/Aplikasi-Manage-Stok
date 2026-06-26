export interface LowStockItem {
  barang_id: string
  nama_barang: string
  stok_saat_ini: number
  stok_minimum: number
  harga_jual: number
}

export interface TopProductData {
  nama_barang: string
  jumlah: number
}

export interface DashboardData {
  totalBarang: number
  penjualanHariIni: number
  pengeluaranHariIni: number
  nilaiModalGudang: number
  potensiPenjualan: number
  totalAset: number
  kekayaanBersih: number
  lowStockItems: LowStockItem[]
  chartData: TopProductData[]
}
