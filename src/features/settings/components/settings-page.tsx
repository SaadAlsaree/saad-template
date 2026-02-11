"use client"

import { useTranslation } from "react-i18next"

import { SettingsForm } from "./settings-form"
import { ThemeToggle } from "./theme-toggle"

export function SettingsPage() {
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
