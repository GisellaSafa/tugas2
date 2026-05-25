'use client'

import { Bill } from '@/types'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'

interface BillCardProps {
  bill: Bill
  onPay?: (billId: string) => void
  paying?: boolean
}

export default function BillCard({ bill, onPay, paying }: BillCardProps) {
  const statusColors = {
    paid: 'bg-green-100 text-green-700',
    unpaid: 'bg-yellow-100 text-yellow-700',
    overdue: 'bg-red-100 text-red-700',
  }

  const statusText = {
    paid: 'LUNAS',
    unpaid: 'BELUM BAYAR',
    overdue: 'TERLAMBAT',
  }

  return (
    <div className="card border-l-4 border-l-primary-500">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg text-gray-800">{bill.period}</h3>
          <p className="text-sm text-gray-500">Pemakaian: {bill.usage} m³</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[bill.status]}`}>
          {statusText[bill.status]}
        </span>
      </div>
      
      <div className="flex justify-between items-end">
        <div>
          <p className="text-2xl font-bold text-primary-600">
            Rp {bill.amount.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Jatuh tempo: {format(new Date(bill.dueDate), 'dd MMMM yyyy', { locale: id })}
          </p>
        </div>
        
        {bill.status !== 'paid' && onPay && (
          <button
            onClick={() => onPay(bill.id)}
            disabled={paying}
            className="btn-primary text-sm px-4 py-2"
          >
            {paying ? 'Memproses...' : 'Bayar Sekarang'}
          </button>
        )}
        
        {bill.status === 'paid' && bill.paidDate && (
          <div className="text-right">
            <p className="text-sm text-green-600">
              <i className="fas fa-check-circle mr-1"></i>
              Lunas {format(new Date(bill.paidDate), 'dd MMM yyyy', { locale: id })}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}