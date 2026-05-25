export interface Customer {
  id: string
  name: string
  email: string
  customerNumber: string
  address: string
  phone: string
  subscriptionDate: string
}

export interface Bill {
  id: string
  period: string
  amount: number
  status: 'paid' | 'unpaid' | 'overdue'
  dueDate: string
  usage: number
  paidDate?: string
}

export interface Usage {
  month: string
  consumption: number
  year: number
}

export interface Payment {
  id: string
  date: string
  amount: number
  method: string
  billPeriod: string
  status: 'success' | 'pending'
}