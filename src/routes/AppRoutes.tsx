import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { MasterPage } from '@/pages/MasterPage'
import { TransaksiPage } from '@/pages/TransaksiPage'
import { LaporanPage } from '@/pages/LaporanPage'
import { KeuanganPage } from '@/pages/KeuanganPage'
import { ProtectedRoute } from './ProtectedRoute'
import { Layout } from '@/layouts/Layout'

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      {/* Protected Routes wrapped in Layout */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/master" element={<MasterPage />} />
        <Route path="/transaksi" element={<TransaksiPage />} />
        <Route path="/laporan" element={<LaporanPage />} />
        <Route path="/keuangan" element={<KeuanganPage />} />
      </Route>
      
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
