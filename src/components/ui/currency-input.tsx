import React from 'react'
import { formatRupiah, parseRupiah } from '@/utils/currency'

export interface CurrencyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label?: string
  error?: string
  value: number
  onChange: (value: number) => void
}

export const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ label, error, className = '', value, onChange, ...props }, ref) => {
    // Format nilai saat ini untuk ditampilkan
    const displayValue = formatRupiah(value)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const rawText = e.target.value
      const parsedValue = parseRupiah(rawText)
      onChange(parsedValue)
    }

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold text-gray-600 tracking-wide text-left">
            {label}
          </label>
        )}
        <input
          type="text"
          ref={ref}
          value={displayValue}
          onChange={handleChange}
          placeholder="Rp 0"
          className={`w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 ${
            error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''
          } ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-0.5 text-left">{error}</span>}
      </div>
    )
  }
)

CurrencyInput.displayName = 'CurrencyInput'
