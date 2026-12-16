"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Play, Search, X } from "lucide-react"

import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  function openSearch() {
    window.dispatchEvent(new CustomEvent("open-command-palette"))
  }

  function replayIntro() {
    window.dispatchEvent(new CustomEvent("replay-endfield-intro"))
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-strong/25 bg-canvas/92 backdrop-blur-md dark:border-hairline">
      {/* Tier 1: Endfield OS Telemetry Rail */}
      <div className="hidden border-b border-hairline bg-elevated/75 sm:block">
        <div className="mx-auto flex h-7 max-w-7xl items-center justify-between px-5 font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase sm:px-6">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            <span>
              ENDFIELD {"//"} L14nY1.LOG {"//"} AI INFRASTRUCTURE
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-hatch-subtle h-2.5 w-20 border border-hairline/80"
            />
            <button
              type="button"
              onClick={replayIntro}
              title="重播开场动画"
              className="inline-flex cursor-pointer items-center gap-1 border border-hairline bg-surface px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
            >
              <Play aria-hidden="true" className="h-2.5 w-2.5 fill-current" />
              <span>BOOT</span>
            </button>
            <span className="inline-flex items-center gap-1.5 text-ink-secondary">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal"
              />
              ONLINE
            </span>
            <span aria-hidden="true" className="tracking-widest text-ink-muted/60">
              — □ ×
            </span>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Command Navigation Bar */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6">
        {/* Emblem & Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
        >
          <span className="relative flex h-9 w-9 items-center justify-center border border-strong/30 bg-surface transition-colors group-hover:border-strong">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 text-ink"
              fill="none"
            >
              <polygon
                points="7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <polygon
                points="12,5 17,12 12,19 7,12"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeOpacity="0.45"
              />
              <rect x="10" y="10" width="4" height="4" fill="#FFE600" />
            </svg>
          </span>
          <div className="flex items-center gap-2">
            <span className="font-display text-base font-bold tracking-tight text-ink">
              {siteConfig.name}
            </span>
            <span className="hidden border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted sm:inline">
              LOG
            </span>
          </div>
        </Link>

        {/* Numbered Primary Navigation */}
        <nav aria-label="主导航" className="hidden items-center gap-1 md:flex">
          {siteConfig.navigation.map((item, idx) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-baseline gap-1.5 px-3.5 py-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
                  active ? "text-ink" : "text-ink-secondary hover:text-ink"
                )}
              >
                <span className="font-mono text-[11px] text-ink-muted">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{item.label}</span>
                {active && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0 h-[2.5px] bg-strong dark:bg-accent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-1.5 h-1.5 w-1.5 bg-accent"
                    />
                  </>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right Command Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-9 cursor-pointer items-center gap-2.5 border border-hairline bg-surface px-3 text-xs text-ink-secondary transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">搜索文章</span>
            <kbd className="border border-hairline bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="打开导航菜单"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-hairline bg-surface text-ink-secondary transition-colors hover:border-strong hover:text-ink md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-hairline bg-surface px-5 py-4 md:hidden"
        >
          <nav aria-label="移动端导航" className="flex flex-col">
            {siteConfig.navigation.map((item, idx) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-hairline py-3.5 text-sm font-medium last:border-b-0",
                    active ? "text-ink" : "text-ink-secondary"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-xs text-ink-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {active && (
                    <span aria-hidden="true" className="h-2 w-2 bg-accent" />
                  )}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
