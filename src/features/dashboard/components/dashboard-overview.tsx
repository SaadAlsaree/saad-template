"use client"

import { useTranslation } from "react-i18next"
import { showSuccessToast } from "@/lib/toast"

import { StatsCard } from "./stats-card"
import { RecentActivity } from "./recent-activity"
import { ChartContainer } from "./chart-container"
import { useDashboardData } from "../hooks/use-dashboard-data"

export function DashboardOverview() {
  const { t } = useTranslation()
  const { stats, revenueData, usersData } = useDashboardData()

  const handleRefresh = () => {
    showSuccessToast(t("common.save") || "Data refreshed successfully!")
  }

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">{t("dashboard.title")}</h2>
        <button
          onClick={handleRefresh}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          {t("common.reset") || "Refresh"}
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={t(`dashboard.stats.${stat.title}`)}
            value={stat.value}
            icon={stat.icon}
            description={`${stat.trend?.isPositive ? "+" : ""}${stat.trend?.value}% from last month`}
            trend={stat.trend}
          />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <ChartContainer
          title={t("settings.sections.theme")}
          data={revenueData}
          type="bar"
          className="col-span-4"
          color="#3b82f6"
        />
        <ChartContainer
          title={t("settings.sections.direction")}
          data={usersData}
          type="pie"
          className="col-span-3"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <RecentActivity />
        <ChartContainer
          title={t("users.title")}
          data={revenueData}
          type="line"
          color="#10b981"
        />
      </div>
    </div>
  )
}
