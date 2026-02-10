"use client"

import { StatsCard } from "@/components/admin/dashboard/stats-card"
import { RecentActivity } from "@/components/admin/dashboard/recent-activity"
import { ChartContainerCustom } from "@/components/admin/dashboard/chart-container"
import { useTranslation } from "react-i18next"

const stats = [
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
]

const revenueData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 2000 },
  { name: "Apr", value: 2780 },
  { name: "May", value: 1890 },
  { name: "Jun", value: 2390 },
  { name: "Jul", value: 3490 }
]

const usersData = [
  { name: "Desktop", value: 400 },
  { name: "Mobile", value: 300 },
  { name: "Tablet", value: 200 }
]

export default function DashboardPage() {
  const { t } = useTranslation()

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">{t("dashboard.title")}</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={t(`dashboard.stats.${stat.title}`)}
            value={stat.value}
            icon={stat.icon}
            description={`${stat.trend.isPositive ? "+" : ""}${stat.trend.value}% from last month`}
            trend={stat.trend}
          />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <ChartContainerCustom
          title={t("settings.sections.theme")}
          data={revenueData}
          type="bar"
          className="col-span-4"
          color="#3b82f6"
        />
        <ChartContainerCustom
          title={t("settings.sections.direction")}
          data={usersData}
          type="pie"
          className="col-span-3"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <RecentActivity />
        <ChartContainerCustom
          title={t("users.title")}
          data={revenueData}
          type="line"
          color="#10b981"
        />
      </div>
    </div>
  )
}
