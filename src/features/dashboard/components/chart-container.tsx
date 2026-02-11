"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer as UIChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, Line, LineChart, Pie, PieChart, Cell } from "recharts"

import type { ChartData, ChartType } from "../types/dashboard.types"

interface DashboardChartProps {
  title: string
  data: ChartData[]
  type: ChartType
  color?: string
  className?: string
}

const COLORS = ["var(--primary)", "oklch(0.65 0.15 200)", "oklch(0.75 0.15 150)", "oklch(0.80 0.15 100)", "oklch(0.85 0.15 50)"]

export function ChartContainer({ title, data, type, color = "var(--primary)", className }: DashboardChartProps) {
  const chartConfig = {
    value: {
      label: "Value",
      color
    }
  }

  if (type === "pie") {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <UIChartContainer config={chartConfig}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="var(--primary)"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </UIChartContainer>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <UIChartContainer config={chartConfig}>
          {type === "line" ? (
            <LineChart data={data}>
              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--color-value)"
                strokeWidth={2}
                dot={{ fill: "var(--color-value)" }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
            </LineChart>
          ) : (
            <BarChart data={data}>
              <Bar dataKey="value" fill="var(--color-value)" radius={[4, 4, 0, 0]} />
              <ChartTooltip content={<ChartTooltipContent />} />
            </BarChart>
          )}
        </UIChartContainer>
      </CardContent>
    </Card>
  )
}
