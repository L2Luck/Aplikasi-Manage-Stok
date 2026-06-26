import React, { createContext, useState, useCallback } from 'react'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastMessage {
  id: string
  type: ToastType
  message: string
}

interface ToastContextType {
  toasts: ToastMessage[]
  addToast: (type: ToastType, message: string) => void
  removeToast: (id: string) => void
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = Math.random().toString(36).substring(2, 9)
    setToasts((prev) => [...prev, { id, type, message }])
    
    // Hapus otomatis setelah 3 detik
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 3000)
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      {/* Wadah Toast di pojok bawah kanan */}
      <div className="fixed bottom-20 md:bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] md:w-96">
        {toasts.map((toast) => {
          const bgColors = {
            success: 'bg-emerald-600 border-emerald-700 text-white',
            error: 'bg-rose-600 border-rose-700 text-white',
            warning: 'bg-amber-500 border-amber-600 text-white',
            info: 'bg-blue-600 border-blue-700 text-white',
          }

          return (
            <div
              key={toast.id}
              className={`flex items-center justify-between p-4 rounded-xl shadow-md border ${bgColors[toast.type]} transition-all duration-300 transform translate-y-0`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-4 text-white hover:opacity-80 focus:outline-none cursor-pointer text-lg font-bold leading-none"
              >
                &times;
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
