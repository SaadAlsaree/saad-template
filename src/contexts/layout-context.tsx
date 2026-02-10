"use client"

import { createContext, useContext, useState, ReactNode, useEffect } from "react"
import i18next from "@/lib/i18n"

interface LayoutSettings {
  direction: "ltr" | "rtl"
  variant: "sidebar" | "floating" | "inset"
  collapsible: "offcanvas" | "icon" | "none"
  fontSize: "sm" | "md" | "lg"
}

interface LayoutContextType {
  settings: LayoutSettings
  variant: string
  setVariant: (variant: "sidebar" | "floating" | "inset") => void
  collapsible: string
  setCollapsible: (collapsible: "offcanvas" | "icon" | "none") => void
  updateSettings: (updates: Partial<LayoutSettings>) => void
  resetLayout: () => void
  defaultVariant: string
  defaultCollapsible: string
}

const defaultSettings: LayoutSettings = {
  direction: "rtl",
  variant: "floating",
  collapsible: "offcanvas",
  fontSize: "md"
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined)

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<LayoutSettings>(defaultSettings)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const savedSettings = localStorage.getItem("layout-settings")
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])



  const updateSettings = (updates: Partial<LayoutSettings>) => {
    const newSettings = { ...settings, ...updates }
    setSettings(newSettings)
    localStorage.setItem("layout-settings", JSON.stringify(newSettings))
  }

  const setVariant = (variant: "sidebar" | "floating" | "inset") => {
    updateSettings({ variant })
  }

  const setCollapsible = (collapsible: "offcanvas" | "icon" | "none") => {
    updateSettings({ collapsible })
  }

  const resetLayout = () => {
    setSettings(defaultSettings)
    localStorage.setItem("layout-settings", JSON.stringify(defaultSettings))
  }

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.dir = settings.direction
      if (settings.direction === "rtl") {
        i18next.changeLanguage("ar")
      } else {
        i18next.changeLanguage("en")
      }
    }
  }, [settings.direction])

  if (!isMounted) {
    return null
  }

  return (
    <LayoutContext.Provider 
      value={{ 
        settings, 
        variant: settings.variant, 
        setVariant,
        collapsible: settings.collapsible,
        setCollapsible,
        updateSettings, 
        resetLayout,
        defaultVariant: defaultSettings.variant,
        defaultCollapsible: defaultSettings.collapsible
      }}
    >
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const context = useContext(LayoutContext)
  if (context === undefined) {
    throw new Error("useLayout must be used within a LayoutProvider")
  }
  return context
}
