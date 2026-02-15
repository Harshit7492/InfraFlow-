import { ReactNode } from 'react'
import { DashboardLayout } from '@/components/dashboard/admin/layout/DashboardLayout'

export default function AdminLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  )
}