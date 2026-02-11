export interface DashboardStats {
  title: string
  value: string
  icon: string
  trend?: {
    value: number
    isPositive: boolean
  }
}

export interface ChartData {
  name: string
  value: number
}

export type ChartType = "line" | "bar" | "pie"

export interface RecentActivityItem {
  id: string
  type: "user" | "revenue" | "alert" | "info"
  message: string
  time: string
}
