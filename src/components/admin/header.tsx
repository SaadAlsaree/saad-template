"use client"

import { Bell, Search, Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { useUser } from "@/contexts/user-context"
import { useLayout } from "@/contexts/layout-context"
import { useI18n } from "@/components/providers/i18n-provider"
import { ConfigDrawer } from "@/components/admin/config-drawer"

export function Header({ children }: { children?: React.ReactNode }) {
  const { user, logout } = useUser()
  const { settings, updateSettings } = useLayout()
  const { t } = useI18n()

  const toggleDirection = () => {
    updateSettings({ direction: settings.direction === "rtl" ? "ltr" : "rtl" })
  }

  return (
    <header className="flex h-[60px] items-center gap-4 border-b bg-background px-6">
      <div className="flex items-center gap-4 flex-1">
        {children}
        <div className="relative hidden md:block w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t("common.search")}
            className="pl-9 bg-background"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ConfigDrawer />
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleDirection}
          title={`Switch to ${settings.direction === "rtl" ? "LTR" : "RTL"}`}
        >
          <Languages className="h-5 w-5" />
          <span className="sr-only">{t("settings.sections.direction")}</span>
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>{t("common.profile")}</DropdownMenuItem>
            <DropdownMenuItem>{t("settings.title")}</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              {t("common.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
