/**
 * Memformat angka ke format mata uang Rupiah tanpa desimal.
 * Contoh: 1500000 -> Rp 1.500.000
 */
export const formatRupiah = (value: number | string | null | undefined): string => {
  if (value === null || value === undefined || value === '') return 'Rp 0'
  const numValue = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(numValue)) return 'Rp 0'
  
  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
  
  return formatter.format(numValue)
}

/**
 * Mengubah string format Rupiah kembali menjadi angka murni.
 * Contoh: "Rp 1.500.000" -> 1500000
 */
export const parseRupiah = (value: string): number => {
  if (!value) return 0
  const cleanString = value.replace(/[^0-9,-]/g, '')
  const parsed = parseInt(cleanString, 10)
  return isNaN(parsed) ? 0 : parsed
}
