"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

const subscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = mounted && resolvedTheme === "dark"
  const label = isDark ? "PROTOCOL-7" : "TALOS-SPEC"

  return (
    <button
      type="button"
      aria-label={`Toggle theme, current ${label}`}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] tracking-wider text-ink-secondary uppercase transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
        className
      )}
    >
      {isDark ? (
        <Moon aria-hidden="true" className="h-3.5 w-3.5" />
      ) : (
        <Sun aria-hidden="true" className="h-3.5 w-3.5" />
      )}
      <span>{label}</span>
    </button>
  )
}
