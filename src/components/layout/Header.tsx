"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Search, X } from "lucide-react"
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { siteConfig, type Locale, type NavKey } from "@/config/site"
import { localizePath, type Dictionary } from "@/i18n"
import { cn } from "@/lib/utils"

const NAV_KEYS: NavKey[] = ["home", "archive", "projects", "about", "links"]

export interface HeaderProps {
  locale: Locale
  dict: Dictionary
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  function openSearch() {
    window.dispatchEvent(new CustomEvent("open-command-palette"))
  }

  function isActive(key: NavKey) {
    const href = localizePath(locale, siteConfig.navigation[key].href)
    if (key === "home") return pathname === href
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Brand */}
        <Link
          href={localizePath(locale, "/")}
          className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
        >
          <span aria-hidden="true" className="h-5 w-1.5 shrink-0 bg-accent" />
          <span className="flex items-center gap-1.5 font-display text-sm font-bold tracking-tight text-ink">
            <span>L14nY1</span>
            <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-ink-muted">
              {"//"}
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink-secondary">
              PROTOCOL
            </span>
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
            title={dict.common.systemOnline}
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
          {NAV_KEYS.map((key) => {
            const active = isActive(key)
            return (
              <Link
                key={key}
                href={localizePath(locale, siteConfig.navigation[key].href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 font-mono text-xs tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
                  active ? "text-ink" : "text-ink-secondary hover:text-ink"
                )}
              >
                {dict.nav[key]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-0.5 bg-accent"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex cursor-pointer items-center gap-2 border border-hairline bg-surface px-2.5 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
          >
            <Search aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{dict.nav.search}</span>
            <span className="text-[10px] text-ink-muted">[⌘K]</span>
          </button>

          <LocaleSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={dict.nav.menu}
            className="inline-flex cursor-pointer items-center justify-center border border-hairline bg-surface p-2 text-ink-secondary transition-colors hover:border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-hairline bg-surface px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_KEYS.map((key) => {
              const active = isActive(key)
              return (
                <Link
                  key={key}
                  href={localizePath(locale, siteConfig.navigation[key].href)}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-hairline py-3 font-mono text-sm transition-colors last:border-b-0",
                    active ? "text-ink" : "text-ink-secondary hover:text-ink"
                  )}
                >
                  <span>{dict.nav[key]}</span>
                  {active && <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />}
                </Link>
              )
            })}
          </nav>
          <div className="mt-4 flex items-center justify-between gap-2">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  )
}
