import React, { useState, useEffect, useRef } from 'react'
import { barangService } from '@/features/barang/services/barangService'
import type { Barang } from '@/features/barang/types/barangType'
import { Input } from './input'
import { formatRupiah } from '@/utils/currency'

interface AutocompleteProps {
  value: string
  onChange: (value: string) => void
  onSelectBarang: (barang: Barang) => void
  error?: string
  label?: string
  placeholder?: string
}

export const BarangAutocomplete: React.FC<AutocompleteProps> = ({
  value,
  onChange,
  onSelectBarang,
  error,
  label,
  placeholder = 'Ketik nama barang...'
}) => {
  const [suggestions, setSuggestions] = useState<Barang[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (value.trim() === '') {
        setSuggestions([])
        return
      }
      setLoading(true)
      const res = await barangService.getAll(value)
      if (res.success && res.data) {
        setSuggestions(res.data)
      }
      setLoading(false)
    }

    const timer = setTimeout(fetchSuggestions, 300)
    return () => clearTimeout(timer)
  }, [value])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className="relative w-full flex flex-col">
      <Input
        label={label}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
        error={error}
        placeholder={placeholder}
        autoComplete="off"
      />
      {isOpen && (value.trim() !== '' || suggestions.length > 0) && (
        <ul className="absolute z-30 top-[70px] left-0 right-0 bg-white border border-gray-100 rounded-xl shadow-lg max-h-48 overflow-y-auto divide-y divide-gray-50 animate-in fade-in slide-in-from-top-1 duration-150 text-left">
          {loading && (
            <li className="px-4 py-2.5 text-xs text-gray-400">Mencari...</li>
          )}
          {!loading && suggestions.length === 0 && (
            <li 
              className="px-4 py-2.5 text-xs text-blue-600 font-semibold cursor-pointer hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              + Buat Barang Baru: &quot;{value}&quot;
            </li>
          )}
          {!loading && suggestions.map((barang) => (
            <li
              key={barang.id}
              onClick={() => {
                onSelectBarang(barang)
                setIsOpen(false)
              }}
              className="px-4 py-2.5 text-xs text-gray-700 hover:bg-slate-50 cursor-pointer flex justify-between items-center"
            >
              <span className="font-semibold text-gray-800">{barang.nama_barang}</span>
              <span className="text-gray-400 text-[10px]">
                Stok: {barang.stok_saat_ini} | Jual: {formatRupiah(barang.harga_jual)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
