"use client"

import { type SVGProps } from "react"
import { CircleCheck, RotateCcw, Settings } from "lucide-react"
import { IconDir } from "@/assets/custom/icon-dir"
import { IconLayoutCompact } from "@/assets/custom/icon-layout-compact"
import { IconLayoutDefault } from "@/assets/custom/icon-layout-default"
import { IconLayoutFull } from "@/assets/custom/icon-layout-full"
import { IconSidebarFloating } from "@/assets/custom/icon-sidebar-floating"
import { IconSidebarInset } from "@/assets/custom/icon-sidebar-inset"
import { IconSidebarSidebar } from "@/assets/custom/icon-sidebar-sidebar"
import { IconThemeDark } from "@/assets/custom/icon-theme-dark"
import { IconThemeLight } from "@/assets/custom/icon-theme-light"
import { IconThemeSystem } from "@/assets/custom/icon-theme-system"
import { cn } from "@/lib/utils"
import { useLayout } from "@/contexts/layout-context"
import { useTheme } from "@/components/providers/theme-provider"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem as RadioItem } from "@/components/ui/radio-group"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useSidebar } from "@/components/ui/sidebar"
import { useTranslation } from "react-i18next"
import { useI18n } from "@/components/providers/i18n-provider"

export function ConfigDrawer() {
  const { setOpen } = useSidebar()
  const { resetTheme } = useTheme()
  const { resetLayout } = useLayout()
  const { t } = useI18n()

  const handleReset = () => {
    setOpen(true)
    resetTheme()
    resetLayout()
  }

  const SHEET_SIDE = t("settings.direction.ltr") === "Left to Right" ? "left" : "right"

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          aria-label={t("settings.themeSettings")}
          aria-describedby="config-drawer-description"
          className="rounded-full transition-all hover:bg-accent hover:scale-110"
        >
          <Settings aria-hidden="true" className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col gap-0" side={SHEET_SIDE}>
        <SheetHeader className="pb-4 text-start border-b">
          <SheetTitle className="text-xl font-semibold">{t("settings.themeSettings")}</SheetTitle>
          <SheetDescription id="config-drawer-description" className="text-sm">
            {t("settings.adjustAppearance")}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-6 overflow-y-auto px-2 py-4">
          <ThemeConfig />
          <SidebarConfig />
          <LayoutConfig />
          <DirConfig />
        </div>
        <SheetFooter className="gap-2 pt-4 border-t">
          <Button
            variant="destructive"
            onClick={handleReset}
            aria-label="Reset all settings to default values"
            className="w-full transition-all hover:scale-105"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            {t("common.reset")}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function SectionTitle({
  title,
  showReset = false,
  onReset,
  className,
}: {
  title: string
  showReset?: boolean
  onReset?: () => void
  className?: string
}) {
  return (
    <div
      className={cn(
        "mb-3 flex items-center justify-between text-sm font-semibold text-muted-foreground",
        className
      )}
    >
      {title}
      {showReset && onReset && (
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6 rounded-full hover:bg-accent transition-all hover:scale-110"
          onClick={onReset}
          aria-label="Reset this setting"
        >
          <RotateCcw className="h-3 w-3" />
        </Button>
      )}
    </div>
  )
}

function RadioConfigItem({
  item,
}: {
  item: {
    value: string
    label: string
    icon: (props: SVGProps<SVGSVGElement>) => React.ReactElement
  }
}) {
  return (
    <RadioItem
      value={item.value}
      className={cn(
        "group relative flex flex-col items-center gap-2 outline-none",
        "transition-all duration-300 ease-in-out",
        "hover:scale-105"
      )}
      aria-label={`Select ${item.label.toLowerCase()}`}
      aria-describedby={`${item.value}-description`}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-lg",
          "ring-1 ring-border transition-all duration-300",
          "group-data-[state=checked]:shadow-xl group-data-[state=checked]:ring-2 group-data-[state=checked]:ring-primary",
          "group-data-[state=checked]:scale-105",
          "group-focus-visible:ring-2 group-focus-visible:ring-primary"
        )}
        role="img"
        aria-hidden="false"
        aria-label={`${item.label} option preview`}
      >
        <CircleCheck
          className={cn(
            "absolute -top-1 -right-1 z-10 size-6 scale-0 transition-all duration-300",
            "fill-primary text-white",
            "group-data-[state=checked]:scale-100"
          )}
          aria-hidden="true"
        />
        <div className={cn(
          "relative h-16 w-20 overflow-hidden rounded-md bg-background p-2",
          "group-data-[state=checked]:bg-accent/50"
        )}>
          <item.icon
            className="h-full w-full"
            aria-hidden="true"
          />
        </div>
      </div>
      <div
        className="text-xs font-medium text-foreground transition-colors"
        id={`${item.value}-description`}
        aria-live="polite"
      >
        {item.label}
      </div>
    </RadioItem>
  )
}

function ThemeConfig() {
  const { defaultTheme, theme, setTheme } = useTheme()
  const { t } = useTranslation()
  return (
    <div className="space-y-3">
      <SectionTitle
        title={t("settings.sections.theme")}
        showReset={theme !== defaultTheme}
        onReset={() => setTheme(defaultTheme)}
      />
      <RadioGroup
        value={theme}
        onValueChange={setTheme}
        className="grid w-full grid-cols-3 gap-4"
        aria-label="Select theme preference"
        aria-describedby="theme-description"
      >
        {[
          {
            value: "system",
            label: t("settings.theme.system"),
            icon: IconThemeSystem,
          },
          {
            value: "light",
            label: t("settings.theme.light"),
            icon: IconThemeLight,
          },
          {
            value: "dark",
            label: t("settings.theme.dark"),
            icon: IconThemeDark,
          },
        ].map((item) => (
          <RadioConfigItem key={item.value} item={item} />
        ))}
      </RadioGroup>
      <div id="theme-description" className="sr-only">
        {t("settings.theme.description")}
      </div>
    </div>
  )
}

function SidebarConfig() {
  const { defaultVariant, variant, setVariant } = useLayout()
  const { t } = useTranslation()
  return (
    <div className="hidden space-y-3 md:block">
      <SectionTitle
        title={t("settings.sections.sidebar")}
        showReset={defaultVariant !== variant}
        onReset={() => setVariant(defaultVariant as "sidebar" | "floating" | "inset")}
      />
      <RadioGroup
        value={variant}
        onValueChange={setVariant}
        className="grid w-full grid-cols-3 gap-4"
        aria-label="Select sidebar style"
        aria-describedby="sidebar-description"
      >
        {[
          {
            value: "inset",
            label: t("settings.sidebar.inset"),
            icon: IconSidebarInset,
          },
          {
            value: "floating",
            label: t("settings.sidebar.floating"),
            icon: IconSidebarFloating,
          },
          {
            value: "sidebar",
            label: t("settings.sidebar.sidebar"),
            icon: IconSidebarSidebar,
          },
        ].map((item) => (
          <RadioConfigItem key={item.value} item={item} />
        ))}
      </RadioGroup>
      <div id="sidebar-description" className="sr-only">
        {t("settings.sidebar.description")}
      </div>
    </div>
  )
}

function LayoutConfig() {
  const { open, setOpen } = useSidebar()
  const { defaultCollapsible, collapsible, setCollapsible } = useLayout()
  const { t } = useTranslation()

  const radioState = open ? "default" : collapsible

  return (
    <div className="hidden space-y-3 md:block">
      <SectionTitle
        title={t("settings.sections.layout")}
        showReset={radioState !== "default"}
        onReset={() => {
          setOpen(true)
          setCollapsible(defaultCollapsible as "offcanvas" | "icon" | "none")
        }}
      />
      <RadioGroup
        value={radioState}
        onValueChange={(v: string) => {
          if (v === "default") {
            setOpen(true)
            return
          }
          setOpen(false)
          setCollapsible(v as "offcanvas" | "icon" | "none")
        }}
        className="grid w-full grid-cols-3 gap-4"
        aria-label="Select layout style"
        aria-describedby="layout-description"
      >
        {[
          {
            value: "default",
            label: t("settings.layout.default"),
            icon: IconLayoutDefault,
          },
          {
            value: "icon",
            label: t("settings.layout.compact"),
            icon: IconLayoutCompact,
          },
          {
            value: "offcanvas",
            label: t("settings.layout.fullLayout"),
            icon: IconLayoutFull,
          },
        ].map((item) => (
          <RadioConfigItem key={item.value} item={item} />
        ))}
      </RadioGroup>
      <div id="layout-description" className="sr-only">
        {t("settings.layout.description")}
      </div>
    </div>
  )
}

function DirConfig() {
  const { settings, updateSettings } = useLayout()
  const { t } = useTranslation()
  const defaultDir = "rtl" as const

  return (
    <div className="space-y-3">
      <SectionTitle
        title={t("settings.sections.direction")}
        showReset={settings.direction !== defaultDir}
        onReset={() => updateSettings({ direction: defaultDir })}
      />
      <RadioGroup
        value={settings.direction}
        onValueChange={(v: string) => updateSettings({ direction: v as "ltr" | "rtl" })}
        className="grid w-full max-w-md grid-cols-3 gap-4"
        aria-label="Select site direction"
        aria-describedby="direction-description"
      >
        {[
          {
            value: "ltr",
            label: t("settings.direction.ltr"),
            icon: (props: SVGProps<SVGSVGElement>) => (
              <IconDir dir="ltr" {...props} />
            ),
          },
          {
            value: "rtl",
            label: t("settings.direction.rtl"),
            icon: (props: SVGProps<SVGSVGElement>) => (
              <IconDir dir="rtl" {...props} />
            ),
          },
        ].map((item) => (
          <RadioConfigItem key={item.value} item={item} />
        ))}
      </RadioGroup>
      <div id="direction-description" className="sr-only">
        {t("settings.direction.description")}
      </div>
    </div>
  )
}
