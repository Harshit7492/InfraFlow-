import {
  Home,
  Users,
  Calendar,
  BarChart3,
  Shield,
  Settings,
  CreditCard,
  UserCheck,
  FileText
} from "lucide-react"

export interface NavChild {
  name: string
  href: string
}

export interface NavItem {
  name: string
  icon: any
  href?: string
  children?: NavChild[]
  
}

export const adminNavigation: NavItem[] = [
  {
    name: "Dashboard",
    icon: Home,
    href: "/admin/dashboard",
  },
  {
    name: "Guests",
    icon: Users,
    children: [
      { name: "All Guests", href: "/admin/guests" },
      { name: "VIP Guests", href: "/admin/guests/vip" },
    ],
  },
  {
    name: "Reservations",
    icon: Calendar,
    children: [
      { name: "All Reservations", href: "/admin/reservations" },
      { name: "Pending", href: "/admin/reservations/pending" },
      { name: "Completed", href: "/admin/reservations/completed" },
    ],
  },
  {
    name: "Analytics",
    icon: BarChart3,
    href: "/admin/analytics",
  },
  {
    name: "Security",
    icon: Shield,
    children: [
      { name: "Admins", href: "/admin/security/admins" },
      { name: "Roles", href: "/admin/security/roles" },
    ],
  },
  {
    name: "Settings",
    icon: Settings,
    href: "/admin/settings",
  },
]
