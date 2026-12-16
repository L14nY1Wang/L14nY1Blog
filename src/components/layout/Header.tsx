"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { siteConfig, type Locale, type NavKey } from "@/config/site";
import { localizePath, type Dictionary } from "@/i18n";
import { cn } from "@/lib/utils";

export interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

interface NavItem {
  key: NavKey;
  index: string;
  href: string;
  label: string;
}

function isPathActive(
  pathname: string,
  href: string,
  homeHref: string
): boolean {
  if (href === homeHref) {
    return pathname === href || pathname === `${href}/`;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const homeHref = localizePath(locale, "/");
  const navItems: readonly NavItem[] = [
    {
      key: "home",
      index: "01",
      href: homeHref,
      label: dict.nav.home,
    },
    {
      key: "archive",
      index: "02",
      href: localizePath(locale, "/archive"),
      label: dict.nav.archive,
    },
    {
      key: "projects",
      index: "03",
      href: localizePath(locale, "/projects"),
      label: dict.nav.projects,
    },
    {
      key: "about",
      index: "04",
      href: localizePath(locale, "/about"),
      label: dict.nav.about,
    },
    {
      key: "links",
      index: "05",
      href: localizePath(locale, "/links"),
      label: dict.nav.links,
    },
  ];

  const openCommandPalette = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-strong/20 bg-canvas/92 backdrop-blur-md dark:border-hairline">
      <div className="hidden border-b border-hairline bg-elevated/70 sm:block">
        <div className="mx-auto flex h-7 max-w-7xl items-center justify-between px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted sm:px-6">
          <div className="flex min-w-0 items-center gap-2 whitespace-nowrap">
            <span>ENDFIELD</span>
            <span className="text-ink-muted/50">{"//"}</span>
            <span>L14nY1.LOG</span>
            <span className="text-ink-muted/50">{"//"}</span>
            <span className="truncate">TALOS-II FIELD NOTES</span>
          </div>
          <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
            <span
              className="bg-hatch-subtle h-2.5 w-20 border border-hairline/70"
              aria-hidden="true"
            />
            <span className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal"
                aria-hidden="true"
              />
              <span>{dict.common.systemOnline}</span>
            </span>
            <span
              className="flex items-center gap-2 text-ink-muted/70"
              aria-hidden="true"
            >
              <span>—</span>
              <span>□</span>
              <span>×</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href={homeHref}
          aria-label={siteConfig.name}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-strong/30 bg-surface text-ink transition-colors group-hover:border-strong">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path
                d="M11 3h10l8 8v10l-8 8H11l-8-8V11l8-8Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M16 7.5 24.5 16 16 24.5 7.5 16 16 7.5Z"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.5"
              />
              <path
                d="M16 12.2 19.8 16 16 19.8 12.2 16 16 12.2Z"
                fill="currentColor"
                className="text-signal"
              />
            </svg>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-display text-lg font-bold leading-none tracking-[0.08em] text-ink">
              L14nY1
            </span>
            <span className="border border-hairline bg-elevated px-1 py-0.5 font-mono text-[8px] leading-none tracking-[0.22em] text-ink-muted">
              LOG
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isPathActive(pathname, item.href, homeHref);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-14 items-center gap-2 px-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                  active
                    ? "font-semibold text-ink"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                <span
                  className={cn(
                    "text-[9px] tracking-[0.08em]",
                    active ? "text-ink-muted" : "text-ink-muted/70"
                  )}
                >
                  {item.index}
                </span>
                <span className="text-ink-muted/50">{"//"}</span>
                <span>{item.label}</span>
                {active ? (
                  <>
                    <span
                      className="absolute right-1.5 top-2 h-1.5 w-1.5 rounded-full bg-signal"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute inset-x-2 bottom-0 h-[2.5px] bg-strong dark:bg-accent"
                      aria-hidden="true"
                    />
                  </>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={dict.nav.search}
            className="flex items-center gap-2 border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-strong hover:text-ink"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{dict.nav.search}</span>
            <span className="hidden items-center border border-hairline bg-elevated px-1.5 py-0.5 text-[10px] text-ink-muted sm:inline-flex">
              [⌘K]
            </span>
          </button>

          <LocaleSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink-secondary transition-colors hover:border-strong hover:text-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-hairline bg-canvas md:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto max-w-7xl px-4 py-1 sm:px-6"
          >
            <ul>
              {navItems.map((item) => {
                const active = isPathActive(pathname, item.href, homeHref);
                return (
                  <li
                    key={item.key}
                    className="border-b border-hairline last:border-b-0"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.16em] transition-colors",
                        active
                          ? "font-semibold text-ink"
                          : "text-ink-secondary hover:text-ink"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[9px] text-ink-muted">
                          {item.index}
                        </span>
                        <span className="text-ink-muted/50">{"//"}</span>
                        <span>{item.label}</span>
                      </span>
                      {active ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-signal"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          className="text-ink-muted/50"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center justify-between gap-3 border-t border-hairline bg-elevated/70 px-4 py-3 sm:px-6">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      ) : null}
    </header>
  );
}
