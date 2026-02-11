"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useI18n } from "@/components/providers/i18n-provider"
import { Icons } from "@/components/icons"
import { useNavItems } from "@/config/nav-config"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()
  const { t } = useI18n()
  const navItems = useNavItems()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false)
    command()
  }, [])

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex h-8 w-full items-center justify-between rounded-md border border-input bg-background px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        <span>{t("common.search") || "Search..."}</span>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <div className="overflow-hidden p-0 shadow-lg">
          <div className="flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground">
            <CommandInput placeholder={t("common.search") || "Search..."} />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              {navItems.map((item) => (
                <CommandGroup key={item.title} heading={item.title}>
                  <CommandItem
                    key={item.url}
                    onSelect={() => runCommand(() => router.push(item.url))}
                  >
                    {item.icon && (
                      <span className="mx-2 h-4 w-4">{React.createElement(Icons[item.icon])}</span>
                    )}
                    <span>{item.title}</span>
                    {item.shortcut && (
                      <CommandShortcut >
                        <span className="text-xs">⌘</span>
                        {item.shortcut[0].toUpperCase()}
                        <span className="text-xs">⌘</span>
                        {item.shortcut[1]?.toUpperCase()}
                      </CommandShortcut>
                    )}
                  </CommandItem>
                  {item.items?.map((subItem) => (
                    <CommandItem
                      key={subItem.url}
                      onSelect={() =>
                        runCommand(() => router.push(subItem.url))
                      }
                    >
                      {subItem.icon && (
                        <span className="mr-2 h-4 w-4">{React.createElement(Icons[subItem.icon])}</span>
                      )}
                      <span>{subItem.title}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </div>
        </div>
      </CommandDialog>
    </>
  )
}
