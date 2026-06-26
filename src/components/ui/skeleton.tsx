import React from 'react'

export const Skeleton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => {
  return (
    <div className={`animate-pulse rounded-xl bg-gray-200/60 ${className}`} {...props} />
  )
}
