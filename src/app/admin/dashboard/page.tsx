import { DashboardStats } from "@/components/dashboard/admin/layout/DashboardStats"

function AdminDashboard() {
  return (
    <div className="space-y-8 mt-5">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#d4af37]/10 to-transparent border border-[#d4af37]/20 rounded-3xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Senior Administrator</h1>
            <p className="text-zinc-400">Imperial Hotel Management System</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-zinc-500">Today</p>
            <p className="text-lg font-semibold text-[#d4af37]">{new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</p>
          </div>
        </div>
      </div>

      {/* Dashboard Stats */}
      <DashboardStats />
    </div>
  )
}

export default AdminDashboard
