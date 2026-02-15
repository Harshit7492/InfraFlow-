"use client"

import { Search, Menu, Bell, ChevronDown, Settings, LogOut, User } from "lucide-react"
import { useState } from "react"
import { cn } from "@/utils/shadcn"

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 z-30 h-16 bg-zinc-900/60 backdrop-blur-2xl border-b border-white/10">
      <div className="flex h-full items-center justify-between px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Global Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-zinc-500" />
            </div>
            <input
              type="text"
              placeholder="Global Search..."
              className="block w-64 lg:w-80 pl-10 pr-3 py-2 border border-white/10 rounded-2xl bg-white/5 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37]/50 transition-all duration-300"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-[#d4af37] rounded-full"></span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-3 p-2 rounded-2xl hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
                    alt="Admin Avatar"
                    className="h-8 w-8 rounded-full border border-[#d4af37]/30"
                  />
                  <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-[#d4af37] rounded-full border border-zinc-900"></div>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-white">John Sterling</p>
                  <p className="text-xs text-[#d4af37] uppercase tracking-wider">Senior Admin</p>
                </div>
              </div>
              <ChevronDown className={cn(
                "h-4 w-4 text-zinc-400 transition-transform duration-200",
                profileOpen && "rotate-180"
              )} />
            </button>

            {/* Dropdown Menu */}
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-zinc-900/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl py-2">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-sm font-medium text-white">John Sterling</p>
                  <p className="text-xs text-[#d4af37] uppercase tracking-wider">Senior Administrator</p>
                  <p className="text-xs text-zinc-500 mt-1">admin@imperial.com</p>
                </div>
                
                <div className="py-2">
                  <a
                    href="/admin/profile"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    Profile
                  </a>
                  <a
                    href="/admin/settings"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </a>
                </div>
                
                <div className="border-t border-white/10 pt-2">
                  <button className="flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors w-full text-left">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}