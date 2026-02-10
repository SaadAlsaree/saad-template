"use client"

import { Header } from "@/components/admin/header"
import { AppSidebar } from "@/components/admin/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header>
          <SidebarTrigger />
        </Header>
        <main className="flex-1 space-y-4 bg-muted/40 p-4 pt-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
