"use client"

import { usePathname, useRouter } from "next/navigation"
import { locales, type Locale } from "@/config/site"
import { switchLocalePath } from "@/i18n"
import { cn } from "@/lib/utils"

const localeLabels: Record<Locale, string> = {
  zh: "ZH",
  en: "EN",
}

function getActiveLocale(pathname: string): Locale | null {
  for (const locale of locales) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale
    }
  }
  return null
}

function persistLocaleCookie(target: Locale) {
  if (typeof document !== "undefined") {
    document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; samesite=lax`
  }
}

export interface LocaleSwitcherProps {
  className?: string
}

export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  const pathname = usePathname()
  const router = useRouter()
  const activeLocale = getActiveLocale(pathname)

  function switchTo(target: Locale) {
    if (target === activeLocale) return
    persistLocaleCookie(target)
    router.push(switchLocalePath(pathname, target))
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "inline-flex items-center divide-x divide-hairline border border-hairline bg-surface font-mono text-xs",
        className
      )}
    >
      {locales.map((locale) => {
        const active = locale === activeLocale
        return (
          <button
            key={locale}
            type="button"
            aria-pressed={active}
            onClick={() => switchTo(locale)}
            className={cn(
              "cursor-pointer px-2.5 py-1.5 tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
              active
                ? "bg-accent font-semibold text-accent-ink"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            {localeLabels[locale]}
          </button>
        )
      })}
    </div>
  )
}
