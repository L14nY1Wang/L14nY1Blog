"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Compass, FileText, Moon, Search, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"

import { siteConfig } from "@/config/site"
import type { SearchItem } from "@/lib/content/types"
import { cn, formatDate } from "@/lib/utils"

interface CommandPaletteProps {
  items: SearchItem[]
}

interface PaletteEntry {
  id: string
  section: "posts" | "nav" | "actions"
  title: string
  meta?: string
  onSelect: () => void
}

export function CommandPalette({ items }: CommandPaletteProps) {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  function closePalette() {
    setOpen(false)
    setQuery("")
    setActiveIndex(0)
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setQuery("")
        setActiveIndex(0)
        setOpen((prev) => {
          const next = !prev
          if (next) requestAnimationFrame(() => inputRef.current?.focus())
          return next
        })
      } else if (e.key === "Escape") {
        setOpen(false)
      }
    }

    function onOpenEvent() {
      setQuery("")
      setActiveIndex(0)
      setOpen(true)
      requestAnimationFrame(() => inputRef.current?.focus())
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("open-command-palette", onOpenEvent)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("open-command-palette", onOpenEvent)
    }
  }, [])

  const entries = useMemo<PaletteEntry[]>(() => {
    const q = query.trim().toLowerCase()

    const matchedPosts: PaletteEntry[] = items
      .filter((item) => {
        if (!q) return true
        return (
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q)) ||
          item.headings.some((h) => h.toLowerCase().includes(q))
        )
      })
      .slice(0, 6)
      .map((item) => ({
        id: `post:${item.slug}`,
        section: "posts",
        title: item.title,
        meta: `${item.category} · ${formatDate(item.date)}`,
        onSelect: () => {
          closePalette()
          router.push(`/posts/${item.slug}`)
        },
      }))

    const matchedNav: PaletteEntry[] = siteConfig.navigation
      .filter((nav) => !q || nav.label.toLowerCase().includes(q) || nav.href.includes(q))
      .map((nav) => ({
        id: `nav:${nav.key}`,
        section: "nav",
        title: nav.label,
        meta: nav.href,
        onSelect: () => {
          closePalette()
          router.push(nav.href)
        },
      }))

    const actions: PaletteEntry[] = [
      {
        id: "action:theme",
        section: "actions" as const,
        title: resolvedTheme === "dark" ? "切换至浅色主题" : "切换至深色主题",
        meta: "THEME",
        onSelect: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark")
          closePalette()
        },
      },
    ].filter((a) => !q || a.title.toLowerCase().includes(q) || "theme".includes(q))

    return [...matchedPosts, ...matchedNav, ...actions]
  }, [items, query, resolvedTheme, router, setTheme])

  const clampedIndex = Math.min(activeIndex, Math.max(0, entries.length - 1))

  if (!open) return null

  const postEntries = entries.filter((e) => e.section === "posts")
  const navEntries = entries.filter((e) => e.section === "nav")
  const actionEntries = entries.filter((e) => e.section === "actions")

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((prev) => (entries.length ? (prev + 1) % entries.length : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((prev) =>
        entries.length ? (prev - 1 + entries.length) % entries.length : 0
      )
    } else if (e.key === "Enter" && entries[clampedIndex]) {
      e.preventDefault()
      entries[clampedIndex].onSelect()
    }
  }

  let cursor = 0

  function renderSection(title: string, list: PaletteEntry[]) {
    if (list.length === 0) return null
    return (
      <div className="py-2">
        <p className="px-4 py-1.5 text-[11px] font-medium text-ink-muted">{title}</p>
        <ul>
          {list.map((entry) => {
            const idx = cursor++
            const isActive = idx === clampedIndex
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={entry.onSelect}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                    isActive
                      ? "bg-accent text-accent-ink"
                      : "text-ink hover:bg-elevated/60"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {entry.section === "posts" ? (
                      <FileText aria-hidden="true" className="h-4 w-4 shrink-0 opacity-70" />
                    ) : entry.section === "nav" ? (
                      <Compass aria-hidden="true" className="h-4 w-4 shrink-0 opacity-70" />
                    ) : resolvedTheme === "dark" ? (
                      <Sun aria-hidden="true" className="h-4 w-4 shrink-0 opacity-70" />
                    ) : (
                      <Moon aria-hidden="true" className="h-4 w-4 shrink-0 opacity-70" />
                    )}
                    <span className="truncate font-medium">{entry.title}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-xs opacity-70">
                    {entry.meta && <span className="hidden sm:inline">{entry.meta}</span>}
                    {isActive && <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="全站搜索"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePalette()
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[14vh] backdrop-blur-xs"
    >
      <div className="w-full max-w-xl overflow-hidden border border-strong/40 bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="搜索文章、标签或页面…"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="关闭搜索"
            className="cursor-pointer p-1 text-ink-muted transition-colors hover:text-ink"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] divide-y divide-hairline overflow-y-auto">
          {entries.length === 0 ? (
            <p className="px-4 py-12 text-center text-sm text-ink-muted">
              没有找到匹配结果，换个关键词试试。
            </p>
          ) : (
            <>
              {renderSection("文章", postEntries)}
              {renderSection("页面", navEntries)}
              {renderSection("快捷操作", actionEntries)}
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-hairline bg-canvas/60 px-4 py-2 font-mono text-[11px] text-ink-muted">
          <span>↑↓ 选择 · ↵ 打开</span>
          <span>ESC 关闭</span>
        </div>
      </div>
    </div>
  )
}
