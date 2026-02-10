"use client"

import { useApp } from "@/contexts/app-context"

export function useSidebar() {
  const { state, toggleSidebar, setSidebar } = useApp()
  return {
    isOpen: state.sidebarOpen,
    toggle: toggleSidebar,
    set: setSidebar
  }
}
