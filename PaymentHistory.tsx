'use client'

import { Payment } from '@/types'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'

interface PaymentHistoryProps {
  payments: Payment[]
  onViewDetail?: (paymentId: string) => void
}

export default function PaymentHistory({ payments, onViewDetail }: PaymentHistoryProps) {
  // Format mata uang ke Rupiah
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  // Get icon berdasarkan metode pembayaran
  const getPaymentIcon = (method: string) => {
    const methodLower = method.toLowerCase()
    if (methodLower.includes('transfer')) return '🏦'
    if (methodLower.includes('virtual')) return '💳'
    if (methodLower.includes('qris')) return '📱'
    if (methodLower.includes('cash')) return '💵'
    return '💳'
  }

  if (payments.length === 0) {
    return (
      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-4">📜 Riwayat Pembayaran</h3>
        <div className="text-center py-8 text-gray-500">
          <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>Belum ada riwayat pembayaran</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800">📜 Riwayat Pembayaran</h3>
        <span className="text-xs text-gray-400">
          {payments.length} transaksi
        </span>
      </div>
      
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
        {payments.map((payment) => (
          <div
            key={payment.id}
            onClick={() => onViewDetail?.(payment.id)}
            className="flex justify-between items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-xl">
                {getPaymentIcon(payment.method)}
              </div>
              <div>
                <p className="font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">
                  {payment.billPeriod}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                  <span>{format(new Date(payment.date), 'dd MMMM yyyy', { locale: id })}</span>
                  <span>•</span>
                  <span>{payment.method}</span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-bold text-primary-600">
                {formatCurrency(payment.amount)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Berhasil
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  )
}