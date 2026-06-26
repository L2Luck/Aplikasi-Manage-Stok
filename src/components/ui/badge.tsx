import React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className = '', ...props }) => {
  const styles = {
    success: 'bg-emerald-50 border border-emerald-200 text-emerald-700',
    warning: 'bg-amber-50 border border-amber-200 text-amber-700',
    danger: 'bg-rose-50 border border-rose-200 text-rose-700',
    info: 'bg-blue-50 border border-blue-200 text-blue-700',
    neutral: 'bg-gray-50 border border-gray-200 text-gray-700',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[variant]} ${className}`} {...props}>
      {children}
    </span>
  )
}
