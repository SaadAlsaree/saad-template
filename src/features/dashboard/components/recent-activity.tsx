"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bell, Users, DollarSign, AlertCircle, LucideIcon } from "lucide-react"

import type { RecentActivityItem } from "../types/dashboard.types"

const activities: RecentActivityItem[] = [
  { id: "1", type: "user", message: "New user registered", time: "2 minutes ago" },
  { id: "2", type: "revenue", message: "New subscription plan purchased", time: "5 minutes ago" },
  { id: "3", type: "alert", message: "Server load high", time: "15 minutes ago" },
  { id: "4", type: "user", message: "User account deleted", time: "1 hour ago" },
  { id: "5", type: "info", message: "System backup completed", time: "2 hours ago" },
  { id: "6", type: "revenue", message: "Payment received", time: "3 hours ago" }
]

const iconMap: Record<RecentActivityItem["type"], LucideIcon> = {
  user: Users,
  revenue: DollarSign,
  alert: AlertCircle,
  info: Bell
}

const colorMap = {
  user: "text-blue-500",
  revenue: "text-green-500",
  alert: "text-red-500",
  info: "text-gray-500"
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <div className="space-y-4">
            {activities.map((activity) => {
              const Icon = iconMap[activity.type]
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`mt-0.5 ${colorMap[activity.type]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
