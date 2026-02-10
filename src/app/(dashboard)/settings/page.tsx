"use client"

import { SettingsForm } from "@/components/admin/settings/settings-form"
import { ThemeToggle } from "@/components/admin/settings/theme-toggle"
import { useTranslation } from "react-i18next"

export default function SettingsPage() {
  const { t } = useTranslation()

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t("settings.title")}</h2>
          <p className="text-muted-foreground">
            {t("settings.manageSettings")}
          </p>
        </div>
        <ThemeToggle />
      </div>
      <SettingsForm />
    </div>
  )
}
