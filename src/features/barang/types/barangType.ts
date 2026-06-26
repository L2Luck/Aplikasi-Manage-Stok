export interface Barang {
  id: string
  nama_barang: string
  harga_jual: number
  stok_saat_ini: number
  stok_minimum: number
  created_at: string
  updated_at: string
}

export interface PurchaseHistoryItem {
  id: string; // pembelian_item_id
  pembelian_id: string;
  tanggal_transaksi: string;
  jumlah: number;
  harga_kulakan: number;
  harga_jual: number;
  total: number;
  batch_used: boolean; // checks if used in batch_fifo_usage
}
