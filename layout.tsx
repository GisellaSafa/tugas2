import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hireism - Recruitment Platform',
  description: 'Manage your recruitment process',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}