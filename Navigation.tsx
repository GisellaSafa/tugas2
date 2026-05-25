'use client'

import { useRouter } from 'next/navigation'
import { Customer } from '@/types'

interface NavigationProps {
  customer: Customer
}

export default function Navigation({ customer }: NavigationProps) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('customer')
    router.push('/login')
  }

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 mb-6 flex justify-between items-center flex-wrap gap-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-primary-700 font-bold text-lg">
            {customer.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-gray-800">Halo, {customer.name}</p>
          <p className="text-sm text-gray-500">{customer.customerNumber}</p>
        </div>
      </div>
      
      <div className="flex gap-3">
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </div>
  )
}