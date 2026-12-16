"use client"

import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"

const emptySubscribe = () => () => {}

export interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "切换到浅色工程图纸主题" : "切换到深色战术终端主题"}
      title={isDark ? "切换到浅色工程图纸主题" : "切换到深色战术终端主题"}
      className={cn(
        "cut-sm inline-flex h-9 cursor-pointer items-center gap-2 border border-hairline bg-surface px-3 font-mono text-[11px] font-medium tracking-wider text-ink-secondary transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
        className
      )}
    >
      {isDark ? (
        <Moon aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
      ) : (
        <Sun aria-hidden="true" className="h-3.5 w-3.5 text-ink" />
      )}
      <span className="hidden sm:inline">
        {isDark ? "PROTOCOL-7" : "TALOS-SPEC"}
      </span>
    </button>
  )
}
