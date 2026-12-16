import Image from "next/image"
import Link from "next/link"
import { Github, Mail, Rss, Terminal } from "lucide-react"

import {
  UpdateHeatmap,
  type HeatmapCell,
  type HeatmapEvent,
} from "@/components/blog/UpdateHeatmap"
import { BarcodeStamp } from "@/components/ui/BarcodeStamp"
import { siteConfig } from "@/config/site"
import type { PostMeta } from "@/lib/content/types"
import { formatDate } from "@/lib/utils"

interface OperatorSidebarProps {
  posts: PostMeta[]
  totalWords: number
  tags: { tag: string; count: number }[]
}

const WEEKS_COUNT = 14

function toIsoDateUTC(date: Date): string {
  const y = date.getUTCFullYear()
  const m = String(date.getUTCMonth() + 1).padStart(2, "0")
  const d = String(date.getUTCDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function parseIsoUTC(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1))
}

function buildHeatmapData(posts: PostMeta[]): {
  weeks: HeatmapCell[][]
  monthLabels: { colIndex: number; label: string }[]
  totalEvents: number
} {
  const eventsByDate = new Map<string, HeatmapEvent[]>()

  for (const post of posts) {
    const pubDate = post.frontmatter.date.slice(0, 10)
    const pubList = eventsByDate.get(pubDate) ?? []
    pubList.push({
      slug: post.slug,
      title: post.frontmatter.title,
      kind: "publish",
      wordCount: post.wordCount,
    })
    eventsByDate.set(pubDate, pubList)

    if (
      post.frontmatter.updated &&
      post.frontmatter.updated.slice(0, 10) !== pubDate
    ) {
      const updDate = post.frontmatter.updated.slice(0, 10)
      const updList = eventsByDate.get(updDate) ?? []
      updList.push({
        slug: post.slug,
        title: post.frontmatter.title,
        kind: "update",
        wordCount: post.wordCount,
      })
      eventsByDate.set(updDate, updList)
    }
  }

  // Anchor to the latest post activity (or today), aligned to Sunday of that week
  const latestActivityIso = Array.from(eventsByDate.keys()).sort().at(-1)
  const todayIso = toIsoDateUTC(new Date())
  const anchorIso =
    latestActivityIso && latestActivityIso > todayIso
      ? latestActivityIso
      : todayIso

  const anchor = parseIsoUTC(anchorIso)
  const dayOfWeek = anchor.getUTCDay() // 0 = Sun, 1 = Mon ... 6 = Sat
  const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek
  const endSunday = new Date(anchor)
  endSunday.setUTCDate(endSunday.getUTCDate() + daysUntilSunday)

  const totalDays = WEEKS_COUNT * 7
  const startMonday = new Date(endSunday)
  startMonday.setUTCDate(startMonday.getUTCDate() - (totalDays - 1))

  const weeks: HeatmapCell[][] = []
  const monthLabels: { colIndex: number; label: string }[] = []
  let lastMonth = -1
  let totalEvents = 0

  for (let w = 0; w < WEEKS_COUNT; w++) {
    const week: HeatmapCell[] = []
    for (let d = 0; d < 7; d++) {
      const current = new Date(startMonday)
      current.setUTCDate(startMonday.getUTCDate() + w * 7 + d)
      const iso = toIsoDateUTC(current)

      if (d === 0) {
        const month = current.getUTCMonth() + 1
        if (month !== lastMonth) {
          monthLabels.push({ colIndex: w, label: `${month}月` })
          lastMonth = month
        }
      }

      const events = eventsByDate.get(iso) ?? []
      totalEvents += events.length

      let level: 0 | 1 | 2 | 3 = 0
      if (events.length > 0) {
        const hasPublish = events.some((e) => e.kind === "publish")
        const maxWords = Math.max(...events.map((e) => e.wordCount))
        if (events.length >= 2 || (hasPublish && maxWords >= 750)) {
          level = 3
        } else if (hasPublish) {
          level = 2
        } else {
          level = 1
        }
      }

      week.push({ date: iso, level, events })
    }
    weeks.push(week)
  }

  return { weeks, monthLabels, totalEvents }
}

export function OperatorSidebar({
  posts,
  totalWords,
  tags,
}: OperatorSidebarProps) {
  const { weeks, monthLabels, totalEvents } = buildHeatmapData(posts)
  const latestDate = posts[0]?.frontmatter.date

  return (
    <aside className="relative cut-tr overflow-hidden border border-strong/70 bg-surface dark:border-hairline">
      {/* Top mechanical dossier bar */}
      <div className="flex items-center justify-between border-b border-hairline bg-elevated/70 px-4 py-2">
        <span className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
          DOSSIER {"//"} OP-01
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-ink-secondary">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal"
          />
          ONLINE
        </span>
      </div>

      {/* Inner registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-9 left-2.5 h-3 w-3 border-t border-l border-ink-muted/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-9 right-2.5 h-3 w-3 border-t border-r border-ink-muted/50"
      />

      <div className="p-6">
        {/* Octagonal Endfield Operator Emblem Avatar */}
        <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute inset-0 h-full w-full text-strong dark:text-ink/80"
            fill="none"
          >
            <polygon
              points="36,6 84,6 114,36 114,84 84,114 36,114 6,84 6,36"
              stroke="currentColor"
              strokeWidth="2"
            />
            <polygon
              points="39,11 81,11 109,39 109,81 81,109 39,109 11,81 11,39"
              stroke="currentColor"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </svg>

          <span
            aria-hidden="true"
            className="absolute -top-0.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border border-strong bg-accent"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border border-strong bg-accent"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -left-0.5 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border border-strong bg-accent"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -right-0.5 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border border-strong bg-accent"
          />

          <div className="clip-octagon relative h-[88px] w-[88px] overflow-hidden bg-elevated">
            <Image
              src="/images/operator-avatar.jpg"
              alt={siteConfig.author.name}
              fill
              sizes="88px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Clear, readable personal identity */}
        <div className="mt-5 text-center">
          <div className="inline-flex items-center gap-2">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              {siteConfig.author.name}
            </h2>
            <span className="bg-strong px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-canvas dark:bg-accent dark:text-accent-ink">
              AI.INFRA
            </span>
          </div>
          <p className="mt-1 text-xs text-ink-muted">{siteConfig.author.role}</p>
          <p className="mt-3.5 text-left text-sm leading-[1.75] text-ink-secondary">
            {siteConfig.author.bio}
          </p>
        </div>

        {/* Crisp Square Icon Actions */}
        <div className="mt-5 grid grid-cols-4 gap-2">
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            aria-label="发送邮件"
            title="发送邮件"
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/rss.xml"
            aria-label="RSS 订阅"
            title="RSS 订阅"
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Rss className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/about"
            aria-label="关于与技术栈"
            title="关于与技术栈"
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Real Interactive Blog Update Heatmap */}
        <div className="mt-6 border-t border-hairline pt-5">
          <UpdateHeatmap
            weeks={weeks}
            monthLabels={monthLabels}
            totalEvents={totalEvents}
          />

          <div className="mt-3 flex items-center justify-between text-xs text-ink-secondary">
            <span>
              <strong className="font-mono font-semibold text-ink">
                {posts.length}
              </strong>{" "}
              篇笔记
            </span>
            <span>
              <strong className="font-mono font-semibold text-ink">
                {(totalWords / 1000).toFixed(1)}k
              </strong>{" "}
              字
            </span>
            <span className="font-mono text-ink-muted">
              {latestDate ? formatDate(latestDate) : "—"}
            </span>
          </div>
        </div>

        {/* Topic Tags */}
        {tags.length > 0 && (
          <div className="mt-6 border-t border-hairline pt-5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs font-semibold text-ink">主题标签</h3>
              <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted">
                TAGS
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {tags.map(({ tag }) => (
                <Link
                  key={tag}
                  href={`/tags/${encodeURIComponent(tag)}`}
                  className="border border-hairline bg-canvas/70 px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Industrial Barcode Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
          <BarcodeStamp serial="SN-2026-L14NY1" compact />
          <Link
            href="/about"
            className="font-mono text-[11px] font-medium text-accent-text transition-colors hover:text-ink"
          >
            ABOUT ↗
          </Link>
        </div>
      </div>

      {/* Signature Endfield Hazard Caution Stripe */}
      <div aria-hidden="true" className="h-2 w-full bg-hazard-stripe" />
    </aside>
  )
}
