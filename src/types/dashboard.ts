import type { LucideIcon } from "lucide-react"

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: "admin" | "user" | "editor"
  status: "active" | "inactive" | "pending"
  createdAt: string
}

export interface DashboardStats {
  totalUsers: number
  totalRevenue: number
  activeSessions: number
  conversionRate: number
}

export interface ChartData {
  name: string
  value: number
}

export interface RecentActivity {
  id: string
  type: "user" | "revenue" | "alert" | "info"
  message: string
  time: string
}

export interface NavigationItem {
  title: string
  href: string
  icon: LucideIcon
  badge?: number
}

export interface TableColumn {
  id: string
  header: string
  accessorKey: string
  cell?: (value: unknown) => React.ReactNode
}
