"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { useI18n } from "@/components/providers/i18n-provider"

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function AppBreadcrumb() {
  const pathname = usePathname()
  const { t } = useI18n()

  const paths = pathname.split("/").filter((path) => path !== "")

  const breadcrumbMap: Record<string, string> = {
    dashboard: t("dashboard.title"),
    users: t("users.title"),
    data: t("data.title"),
    settings: t("settings.title"),
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        {paths.map((path, index) => {
          const href = `/${paths.slice(0, index + 1).join("/")}`
          const isLast = index === paths.length - 1
          const label = breadcrumbMap[path] || path

          return (
            <React.Fragment key={href}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={href}>{label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
