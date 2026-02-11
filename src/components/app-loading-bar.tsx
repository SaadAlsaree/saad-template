"use client"

import { usePathname } from "next/navigation"
import React from "react"
import LoadingBar from "react-top-loading-bar"
import type { LoadingBarRef } from "react-top-loading-bar"

export function AppLoadingBar() {
  const pathname = usePathname()
  const loadingBarRef = React.useRef<LoadingBarRef>(null)

  React.useEffect(() => {
    loadingBarRef.current?.continuousStart()
    
    const timer = setTimeout(() => {
      loadingBarRef.current?.complete()
    }, 800)

    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <LoadingBar
      color="#3b82f6"
      height={3}
      waitingTime={400}
      shadow
      className="fixed top-0 left-0 right-0 z-50 h-[3px]"
      ref={loadingBarRef}
      style={{ height: '3px' }}
    />
  )
}
