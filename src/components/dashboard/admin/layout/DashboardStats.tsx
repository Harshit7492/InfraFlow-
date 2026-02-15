"use client"

import { TrendingUp, Users, Calendar, DollarSign, Crown, Star, MapPin, Clock } from "lucide-react"

const stats = [
  {
    name: "Total Revenue",
    value: "$2.4M",
    change: "+12.5%",
    changeType: "positive",
    icon: DollarSign,
    description: "Monthly revenue"
  },
  {
    name: "Active Guests",
    value: "847",
    change: "+8.2%",
    changeType: "positive", 
    icon: Users,
    description: "Currently checked in"
  },
  {
    name: "Reservations",
    value: "1,234",
    change: "+15.3%",
    changeType: "positive",
    icon: Calendar,
    description: "This month"
  },
  {
    name: "Occupancy Rate",
    value: "94.2%",
    change: "+2.1%",
    changeType: "positive",
    icon: TrendingUp,
    description: "Current occupancy"
  }
]

const suites = [
  { name: "Presidential Suite", status: "Occupied", guest: "Mr. Harrison", checkout: "Dec 28" },
  { name: "Royal Penthouse", status: "Available", guest: null, checkout: null },
  { name: "Imperial Suite", status: "Maintenance", guest: null, checkout: "Dec 26" },
  { name: "Crown Suite", status: "Occupied", guest: "Ms. Chen", checkout: "Dec 30" }
]

export function DashboardStats() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 hover:border-[#d4af37]/30 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="p-3 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/20">
                <stat.icon className="h-6 w-6 text-[#d4af37]" strokeWidth={1.5} />
              </div>
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
              <p className="text-sm text-zinc-400 mt-1">{stat.name}</p>
              <p className="text-xs text-zinc-500 mt-1">{stat.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Premium Suites Status */}
      <div className="bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20">
            <Crown className="h-5 w-5 text-[#d4af37]" strokeWidth={1.5} />
          </div>
          <h2 className="text-xl font-semibold text-white">Premium Suites</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {suites.map((suite) => (
            <div
              key={suite.name}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-white text-sm">{suite.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  suite.status === 'Occupied' 
                    ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                    : suite.status === 'Available'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {suite.status}
                </span>
              </div>
              
              {suite.guest && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Users className="h-3 w-3" />
                    <span>{suite.guest}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Clock className="h-3 w-3" />
                    <span>Checkout: {suite.checkout}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}