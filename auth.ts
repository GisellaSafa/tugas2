'use client'

import { Customer, Bill, Usage, Payment } from '@/types'

// Mock data untuk demo
const mockCustomer: Customer = {
  id: 'CUST001',
  name: 'Budi Santoso',
  email: 'budi.santoso@email.com',
  customerNumber: 'PDAM-2024-0001',
  address: 'Jl. Merdeka No. 45, RT 02/RW 03, Kelurahan Sukamaju, Kecamatan Kota Baru',
  phone: '081234567890',
  subscriptionDate: '2020-03-15',
}

const mockBills: Bill[] = [
  {
    id: 'BILL001',
    period: 'Mei 2026',
    amount: 185000,
    status: 'unpaid',
    dueDate: '2026-06-10',
    usage: 28,
  },
  {
    id: 'BILL002',
    period: 'April 2026',
    amount: 178000,
    status: 'paid',
    dueDate: '2026-05-10',
    usage: 26,
    paidDate: '2026-05-05',
  },
  {
    id: 'BILL003',
    period: 'Maret 2026',
    amount: 192000,
    status: 'paid',
    dueDate: '2026-04-10',
    usage: 30,
    paidDate: '2026-04-08',
  },
  {
    id: 'BILL004',
    period: 'Februari 2026',
    amount: 165000,
    status: 'paid',
    dueDate: '2026-03-10',
    usage: 24,
    paidDate: '2026-03-07',
  },
]

const mockUsageData: Usage[] = [
  { month: 'Jan', consumption: 22, year: 2026 },
  { month: 'Feb', consumption: 24, year: 2026 },
  { month: 'Mar', consumption: 30, year: 2026 },
  { month: 'Apr', consumption: 26, year: 2026 },
  { month: 'Mei', consumption: 28, year: 2026 },
  { month: 'Jun', consumption: 0, year: 2026 },
]

const mockPayments: Payment[] = [
  {
    id: 'PAY001',
    date: '2026-05-05',
    amount: 178000,
    method: 'Transfer Bank',
    billPeriod: 'April 2026',
    status: 'success',
  },
  {
    id: 'PAY002',
    date: '2026-04-08',
    amount: 192000,
    method: 'Virtual Account',
    billPeriod: 'Maret 2026',
    status: 'success',
  },
  {
    id: 'PAY003',
    date: '2026-03-07',
    amount: 165000,
    method: 'QRIS',
    billPeriod: 'Februari 2026',
    status: 'success',
  },
]

// Simulasi login
export async function login(email: string, password: string): Promise<{ success: boolean; customer?: Customer; error?: string }> {
  // Simulasi delay network
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Demo credentials: email: budi.santoso@email.com, password: pdam123
  if (email === 'budi.santoso@email.com' && password === 'pdam123') {
    return { success: true, customer: mockCustomer }
  }
  
  return { success: false, error: 'Email atau password salah' }
}

// Get customer data
export async function getCustomer(): Promise<Customer> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockCustomer
}

// Get bills
export async function getBills(): Promise<Bill[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockBills
}

// Get usage data
export async function getUsageData(): Promise<Usage[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockUsageData
}

// Get payment history
export async function getPaymentHistory(): Promise<Payment[]> {
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockPayments
}

// Pay bill
export async function payBill(billId: string): Promise<{ success: boolean; message: string }> {
  await new Promise(resolve => setTimeout(resolve, 1500))
  return { success: true, message: 'Pembayaran berhasil diproses' }
}