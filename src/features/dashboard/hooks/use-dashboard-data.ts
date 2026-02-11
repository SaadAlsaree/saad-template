import { useMemo } from "react"

import type { DashboardStats, ChartData } from "../types/dashboard.types"

export function useDashboardData() {
  const stats = useMemo<DashboardStats[]>(() => [
    {
      title: "totalUsers",
      value: "12,345",
      icon: "users",
      trend: { value: 23.1, isPositive: true }
    },
    {
      title: "totalRevenue",
      value: "$45,231",
      icon: "dollarSign",
      trend: { value: 12.5, isPositive: true }
    },
    {
      title: "activeSessions",
      value: "573",
      icon: "activity",
      trend: { value: 15, isPositive: true }
    },
    {
      title: "conversionRate",
      value: "12.5%",
      icon: "trendingUp",
      trend: { value: 4.3, isPositive: true }
    }
  ], [])

  const revenueData = useMemo<ChartData[]>(() => [
    { name: "Jan", value: 4000 },
    { name: "Feb", value: 3000 },
    { name: "Mar", value: 2000 },
    { name: "Apr", value: 2780 },
    { name: "May", value: 1890 },
    { name: "Jun", value: 2390 },
    { name: "Jul", value: 3490 }
  ], [])

  const usersData = useMemo<ChartData[]>(() => [
    { name: "Desktop", value: 400 },
    { name: "Mobile", value: 300 },
    { name: "Tablet", value: 200 }
  ], [])

  return { stats, revenueData, usersData }
}
