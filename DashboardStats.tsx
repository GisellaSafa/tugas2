'use client'

import { Bill } from '@/types'

interface DashboardStatsProps {
  bills: Bill[]
}

export default function DashboardStats({ bills }: DashboardStatsProps) {
  const unpaidBill = bills.find(b => b.status === 'unpaid')
  const totalUnpaid = bills
    .filter(b => b.status === 'unpaid')
    .reduce((sum, b) => sum + b.amount, 0)
  const averageUsage = Math.round(
    bills.filter(b => b.status === 'paid').reduce((sum, b) => sum + b.usage, 0) / 
    bills.filter(b => b.status === 'paid').length
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-100 text-sm">Tagihan Berjalan</p>
            <p className="text-3xl font-bold mt-1">Rp {unpaidBill?.amount.toLocaleString() || 0}</p>
            <p className="text-sm mt-2">Periode: {unpaidBill?.period || '-'}</p>
          </div>
          <div className="text-4xl opacity-80">💧</div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-100 text-sm">Total Tagihan Belum Dibayar</p>
            <p className="text-3xl font-bold mt-1">Rp {totalUnpaid.toLocaleString()}</p>
            <p className="text-sm mt-2">{bills.filter(b => b.status === 'unpaid').length} tagihan</p>
          </div>
          <div className="text-4xl opacity-80">📋</div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Rata-rata Pemakaian</p>
            <p className="text-3xl font-bold mt-1">{averageUsage || 0} m³</p>
            <p className="text-sm mt-2">Per bulan</p>
          </div>
          <div className="text-4xl opacity-80">📊</div>
        </div>
      </div>
    </div>
  )
}