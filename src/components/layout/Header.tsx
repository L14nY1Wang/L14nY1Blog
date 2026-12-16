"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Search, X } from "lucide-react"

import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  function openSearch() {
    window.dispatchEvent(new CustomEvent("open-command-palette"))
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
        >
          <span className="relative flex h-8 w-8 items-center justify-center border border-strong/25 bg-surface transition-colors group-hover:border-strong">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 text-ink"
              fill="none"
            >
              <polygon
                points="7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <rect x="9.5" y="9.5" width="5" height="5" fill="#FFE600" />
            </svg>
          </span>
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-base font-bold tracking-tight text-ink">
              {siteConfig.name}
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-ink-muted sm:inline">
              AI INFRA
            </span>
          </div>
        </Link>

        {/* Primary navigation */}
        <nav aria-label="主导航" className="hidden items-center gap-7 md:flex">
          {siteConfig.navigation.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
                  active
                    ? "text-ink"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-[2.5px] transition-transform duration-200",
                    active
                      ? "scale-x-100 bg-accent"
                      : "scale-x-0 bg-strong/40"
                  )}
                />
              </Link>
            )
          })}
        </nav>

        {/* Right utilities */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-9 cursor-pointer items-center gap-2.5 border border-hairline bg-surface px-3 text-xs text-ink-secondary transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">搜索</span>
            <kbd className="hidden font-mono text-[10px] text-ink-muted md:inline">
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

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-hairline bg-surface px-5 py-4 md:hidden"
        >
          <nav aria-label="移动端导航" className="flex flex-col">
            {siteConfig.navigation.map((item) => {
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
                  <span>{item.label}</span>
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
