'use client'

import { Usage } from '@/types'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'

interface UsageChartProps {
  data: Usage[]
}

export default function UsageChart({ data }: UsageChartProps) {
  const chartData = data.map(item => ({
    bulan: item.month,
    pemakaian: item.consumption,
  }))

  // Custom tooltip formatter yang benar untuk TypeScript
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-xl shadow-lg border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-1">{label}</p>
          <p className="text-lg font-bold text-primary-600">
            {payload[0].value} m³
          </p>
          <p className="text-xs text-gray-500">Pemakaian air</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="card">
      <h3 className="font-semibold text-gray-800 mb-4">📈 Grafik Pemakaian Air 6 Bulan Terakhir</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="bulan" stroke="#64748b" />
            <YAxis 
              label={{ value: 'm³', angle: -90, position: 'insideLeft', style: { fill: '#64748b' } }} 
              stroke="#64748b" 
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="pemakaian" 
              stroke="#0284c7" 
              fill="url(#colorUsage)" 
              strokeWidth={2} 
            />
            <Line 
              type="monotone" 
              dataKey="pemakaian" 
              stroke="#0369a1" 
              strokeWidth={2} 
              dot={{ fill: '#0284c7', r: 4 }} 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}