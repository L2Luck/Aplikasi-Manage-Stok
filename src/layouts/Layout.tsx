import React from 'react'
import { Link, useLocation, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { 
  LayoutDashboard, 
  Layers, 
  ArrowLeftRight, 
  FileText, 
  Wallet, 
  LogOut, 
  User 
} from 'lucide-react'

export const Layout: React.FC = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const toast = useToast()

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Master', path: '/master', icon: Layers },
    { name: 'Transaksi', path: '/transaksi', icon: ArrowLeftRight },
    { name: 'Laporan', path: '/laporan', icon: FileText },
    { name: 'Keuangan', path: '/keuangan', icon: Wallet },
  ]

  const handleLogout = async () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
      await logout()
      toast.success('Berhasil keluar.')
    }
  }

  const getPageTitle = () => {
    const activeItem = menuItems.find(item => location.pathname.startsWith(item.path))
    return activeItem ? activeItem.name : 'Aplikasi'
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800">
      {/* SIDEBAR FOR DESKTOP */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white fixed h-screen z-20">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            M
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">Toko Berkah</h1>
            <p className="text-[10px] text-slate-400 font-medium">Sistem Manajemen Stok</p>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname.startsWith(item.path)
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* Sidebar Footer / User Info */}
        <div className="p-4 border-t border-slate-800 flex flex-col gap-3 bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-800 rounded-full flex items-center justify-center text-slate-300">
              <User size={18} />
            </div>
            <div className="overflow-hidden">
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Pemilik Usaha</p>
              <p className="text-xs font-semibold text-slate-200 truncate max-w-[150px]">
                {user?.email}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 bg-slate-800 hover:bg-red-650 hover:text-white rounded-xl text-xs font-semibold transition-all duration-200 text-slate-400 cursor-pointer"
          >
            <LogOut size={14} />
            Keluar
          </button>
        </div>
      </aside>

      {/* TOP HEADER & CONTENT AREA */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen pb-20 md:pb-0">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800">{getPageTitle()}</h2>
          
          {/* Mobile Profile & Logout */}
          <div className="flex md:hidden items-center gap-2">
            <span className="text-xs text-gray-500 font-semibold max-w-[120px] truncate">
              {user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg cursor-pointer transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* BOTTOM NAVIGATION FOR MOBILE */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around py-2.5 px-2 z-20 shadow-[0_-4px_12px_rgba(0,0,0,0.03)]">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname.startsWith(item.path)
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-blue-600'
                  : 'text-gray-400 hover:text-gray-650'
              }`}
            >
              <Icon size={20} className={isActive ? 'scale-110' : ''} />
              <span className="text-[10px] font-semibold tracking-wide">
                {item.name}
              </span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
