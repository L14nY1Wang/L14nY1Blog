"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { cn } from "@/lib/utils"

export interface HeatmapEvent {
  slug: string
  title: string
  kind: "publish" | "update"
  wordCount: number
}

export interface HeatmapCell {
  date: string // YYYY-MM-DD
  level: 0 | 1 | 2 | 3
  events: HeatmapEvent[]
}

interface UpdateHeatmapProps {
  weeks: HeatmapCell[][] // 14 columns x 7 rows (Mon..Sun)
  monthLabels: { colIndex: number; label: string }[]
  totalEvents: number
}

const CELL_STYLES: Record<0 | 1 | 2 | 3, string> = {
  0: "bg-elevated/90 border border-hairline/60 hover:border-strong/50",
  1: "bg-ink-muted/45 border border-ink-muted/30 hover:border-strong",
  2: "bg-strong/80 border border-strong hover:ring-1 hover:ring-accent dark:bg-ink/70",
  3: "bg-accent border border-strong/40 shadow-[0_0_6px_rgba(255,230,0,0.45)] hover:border-strong",
}

function formatShortDate(iso: string): string {
  return iso.replaceAll("-", ".")
}

export function UpdateHeatmap({
  weeks,
  monthLabels,
  totalEvents,
}: UpdateHeatmapProps) {
  const router = useRouter()
  const [hovered, setHovered] = useState<HeatmapCell | null>(null)

  return (
    <div>
      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">更新热力图</span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-accent-text">
          {weeks.length}W · {totalEvents} 次记录
        </span>
      </div>

      {/* Heatmap frame */}
      <div
        className="mt-2.5 border border-hairline bg-canvas/60 p-2.5"
        onMouseLeave={() => setHovered(null)}
      >
        {/* Month ticks */}
        <div className="relative mb-1.5 h-3">
          {monthLabels.map((m) => (
            <span
              key={`${m.colIndex}-${m.label}`}
              style={{ left: `${(m.colIndex / weeks.length) * 100}%` }}
              className="absolute top-0 font-mono text-[9px] leading-none whitespace-nowrap text-ink-muted"
            >
              {m.label}
            </span>
          ))}
        </div>

        {/* 14 weeks x 7 days matrix */}
        <div
          className="grid gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          role="grid"
          aria-label="近 14 周博客更新热力图"
        >
          {weeks.map((week, colIdx) => (
            <div key={colIdx} className="grid grid-rows-7 gap-[3px]">
              {week.map((cell) => {
                const hasEvents = cell.events.length > 0
                const primary = cell.events[0]
                const label = hasEvents
                  ? `${formatShortDate(cell.date)} · ${
                      primary.kind === "publish" ? "发布" : "更新"
                    }《${primary.title}》`
                  : `${formatShortDate(cell.date)} · 无更新`

                return (
                  <button
                    key={cell.date}
                    type="button"
                    aria-label={label}
                    title={label}
                    onMouseEnter={() => setHovered(cell)}
                    onFocus={() => setHovered(cell)}
                    onClick={() => {
                      if (primary) router.push(`/posts/${primary.slug}`)
                    }}
                    className={cn(
                      "aspect-square w-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-strong",
                      CELL_STYLES[cell.level],
                      hasEvents ? "cursor-pointer" : "cursor-default"
                    )}
                  />
                )
              })}
            </div>
          ))}
        </div>

        {/* Live telemetry readout bar */}
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-hairline/80 pt-2">
          <div className="min-w-0 truncate font-mono text-[10px] text-ink-secondary">
            {hovered ? (
              hovered.events.length > 0 ? (
                <span>
                  <span className="text-ink">{formatShortDate(hovered.date)}</span>{" "}
                  · {hovered.events[0].kind === "publish" ? "发布" : "更新"}《
                  {hovered.events[0].title}》
                </span>
              ) : (
                <span className="text-ink-muted">
                  {formatShortDate(hovered.date)} · 无更新记录
                </span>
              )
            ) : (
              <span className="text-ink-muted">悬停查看日期 · 点击跳转文章</span>
            )}
          </div>

          {/* Intensity legend */}
          <div
            aria-hidden="true"
            className="flex shrink-0 items-center gap-1 font-mono text-[9px] text-ink-muted"
          >
            <span>少</span>
            <span className="h-2 w-2 border border-hairline/70 bg-elevated" />
            <span className="h-2 w-2 bg-ink-muted/45" />
            <span className="h-2 w-2 bg-strong/80 dark:bg-ink/70" />
            <span className="h-2 w-2 bg-accent" />
            <span>多</span>
          </div>
        </div>
      </div>
    </div>
  )
}
