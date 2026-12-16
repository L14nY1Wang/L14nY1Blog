"use client"

import { useEffect, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Terminal } from "lucide-react"
import { siteConfig, type Locale, type NavKey } from "@/config/site"
import { localizePath, switchLocalePath, type Dictionary } from "@/i18n"
import type { SearchItem } from "@/lib/content/types"
import { cn } from "@/lib/utils"

const NAV_KEYS: NavKey[] = ["home", "archive", "projects", "about", "links"]

function persistLocaleCookie(target: Locale) {
  if (typeof document !== "undefined") {
    document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; samesite=lax`
  }
}

interface PaletteEntry {
  key: string
  kind: "post" | "nav" | "action"
  label: string
  post?: SearchItem
  href?: string
  action?: "theme" | "locale"
}

export interface CommandPaletteProps {
  locale: Locale
  dict: Dictionary
  items: SearchItem[]
}

export function CommandPalette({ locale, dict, items }: CommandPaletteProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setQuery("")
        setActiveIndex(0)
        setOpen((prev) => !prev)
        return
      }
      if (event.key === "Escape") {
        setOpen(false)
        setQuery("")
        setActiveIndex(0)
      }
    }

    function handleOpenEvent() {
      setQuery("")
      setActiveIndex(0)
      setOpen(true)
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("open-command-palette", handleOpenEvent)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("open-command-palette", handleOpenEvent)
    }
  }, [])

  if (!open) return null

  function closePalette() {
    setOpen(false)
    setQuery("")
    setActiveIndex(0)
  }

  const needle = query.trim().toLowerCase()

  const matchedPosts = items.filter((item) => {
    if (!needle) return true
    const haystack = [
      item.title,
      item.summary,
      item.category,
      ...item.tags,
      item.code ?? "",
      ...item.headings,
    ]
      .join(" ")
      .toLowerCase()
    return haystack.includes(needle)
  })

  const otherLocale: Locale = locale === "zh" ? "en" : "zh"

  const postEntries: PaletteEntry[] = matchedPosts.map((item) => ({
    key: `post:${item.slug}`,
    kind: "post",
    label: item.title,
    post: item,
  }))

  const navEntries: PaletteEntry[] = NAV_KEYS.map((key) => ({
    key: `nav:${key}`,
    kind: "nav",
    label: dict.nav[key],
    href: localizePath(locale, siteConfig.navigation[key].href),
  }))

  const actionEntries: PaletteEntry[] = [
    {
      key: "action:theme",
      kind: "action",
      label: dict.search.toggleTheme,
      action: "theme",
    },
    {
      key: "action:locale",
      kind: "action",
      label: dict.search.switchLocale,
      action: "locale",
    },
  ]

  const flatEntries = [...postEntries, ...navEntries, ...actionEntries]
  const clampedActiveIndex = Math.min(activeIndex, Math.max(0, flatEntries.length - 1))

  const groups = [
    {
      key: "posts",
      title: dict.search.sectionPosts,
      entries: postEntries,
      start: 0,
      emptyLabel: dict.search.empty,
    },
    {
      key: "navigation",
      title: dict.search.sectionNavigation,
      entries: navEntries,
      start: postEntries.length,
      emptyLabel: null,
    },
    {
      key: "actions",
      title: dict.search.sectionActions,
      entries: actionEntries,
      start: postEntries.length + navEntries.length,
      emptyLabel: null,
    },
  ]

  function runEntry(entry: PaletteEntry) {
    if (entry.kind === "post" && entry.post) {
      router.push(localizePath(locale, `/posts/${entry.post.slug}`))
    } else if (entry.kind === "nav" && entry.href) {
      router.push(entry.href)
    } else if (entry.action === "theme") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    } else if (entry.action === "locale") {
      persistLocaleCookie(otherLocale)
      router.push(switchLocalePath(pathname, otherLocale))
    }
    closePalette()
  }

  function handlePaletteKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      if (flatEntries.length === 0) return
      setActiveIndex((clampedActiveIndex + 1) % flatEntries.length)
      return
    }
    if (event.key === "ArrowUp") {
      event.preventDefault()
      if (flatEntries.length === 0) return
      setActiveIndex((clampedActiveIndex - 1 + flatEntries.length) % flatEntries.length)
      return
    }
    if (event.key === "Enter") {
      event.preventDefault()
      const entry = flatEntries[clampedActiveIndex]
      if (entry) runEntry(entry)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-[12vh] backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) closePalette()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={dict.search.placeholder}
        className="cut-tr w-full max-w-xl overflow-hidden border border-strong bg-surface shadow-2xl"
        onKeyDown={handlePaletteKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
          <Terminal aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-text" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            placeholder={dict.search.placeholder}
            aria-label={dict.search.placeholder}
            className="min-w-0 flex-1 bg-transparent font-mono text-sm text-ink placeholder:text-ink-secondary focus:outline-none"
          />
          <kbd className="shrink-0 border border-hairline px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-ink-secondary">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto py-2">
          {groups.map((group) => (
            <section key={group.key} className="py-1">
              <h3 className="px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink-secondary">
                {group.title}
              </h3>
              {group.entries.length === 0 ? (
                group.emptyLabel ? (
                  <p className="px-4 py-2 text-sm text-ink-secondary">{group.emptyLabel}</p>
                ) : null
              ) : (
                group.entries.map((entry, offset) => {
                  const index = group.start + offset
                  const active = index === clampedActiveIndex
                  return (
                    <button
                      key={entry.key}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => runEntry(entry)}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-3 border-l-2 px-4 py-2 text-left text-sm transition-colors",
                        active
                          ? "border-accent bg-accent/10 text-ink"
                          : "border-transparent text-ink-secondary hover:text-ink",
                      )}
                    >
                      <span className="truncate">{entry.label}</span>
                      {entry.kind === "post" && entry.post && (
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                          {entry.post.code ?? entry.post.category}
                        </span>
                      )}
                    </button>
                  )
                })
              )}
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
          <span>{dict.search.shortcutHint}</span>
          <span>{dict.search.escHint}</span>
        </div>
      </div>
    </div>
  )
}
