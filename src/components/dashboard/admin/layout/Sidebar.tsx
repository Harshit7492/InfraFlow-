"use client"

import { useState } from "react"
import { X, Crown, ChevronDown } from "lucide-react"
import { cn } from "@/utils/shadcn"
import { adminNavigation } from "@/utils/adminPath"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const renderNav = (isMobile = false) => (
    <ul role="list" className="flex flex-1 flex-col gap-y-2">
      {adminNavigation.map((item) => (
        <li key={item.name}>
          {item.href ? (
            <a
              href={item.href}
              onClick={isMobile ? onClose : undefined}
              className="group flex gap-x-3 rounded-2xl p-3 text-sm font-light text-zinc-300 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-[#d4af37]/20"
            >
              <item.icon className="h-5 w-5 text-zinc-500 group-hover:text-[#d4af37]" strokeWidth={1.5} />
              {item.name}
            </a>
          ) : (
            <>
              {/* Parent Dropdown */}
              <button
                onClick={() =>
                  setOpenMenu(openMenu === item.name ? null : item.name)
                }
                className="w-full flex items-center justify-between rounded-2xl p-3 text-sm font-light text-zinc-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-[#d4af37]/20"
              >
                <div className="flex gap-x-3 items-center">
                  <item.icon className="h-5 w-5 text-zinc-500" strokeWidth={1.5} />
                  {item.name}
                </div>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openMenu === item.name ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Children */}
              {item.children && openMenu === item.name && (
                <ul className="ml-8 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <li key={child.name}>
                      <a
                        href={child.href}
                        onClick={isMobile ? onClose : undefined}
                        className="block rounded-xl px-3 py-2 text-xs text-zinc-400 hover:text-white hover:bg-white/5"
                      >
                        {child.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </li>
      ))}
    </ul>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-zinc-900/40 backdrop-blur-2xl border-r border-white/10 px-6 pb-4">
          {/* Logo */}
          <div className="flex h-20 shrink-0 items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20">
                <Crown className="h-6 w-6 text-[#d4af37]" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-xl font-serif text-white italic">Imperial</h1>
                <p className="text-[9px] uppercase tracking-widest text-[#d4af37]/60">
                  Admin Portal
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col">{renderNav()}</nav>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 z-50 flex w-64 flex-col transition-transform duration-300 lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-zinc-900/90 backdrop-blur-2xl border-r border-white/10 px-6 pb-4">
          {/* Mobile Header */}
          <div className="flex h-20 shrink-0 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20">
                <Crown className="h-6 w-6 text-[#d4af37]" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-xl font-serif text-white italic">Imperial</h1>
                <p className="text-[9px] uppercase tracking-widest text-[#d4af37]/60">
                  Admin Portal
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex flex-1 flex-col">{renderNav(true)}</nav>
        </div>
      </div>
    </>
  )
}
