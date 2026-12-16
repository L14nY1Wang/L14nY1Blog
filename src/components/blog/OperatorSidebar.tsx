import Image from "next/image"
import Link from "next/link"
import { Github, Mail, Rss, Terminal } from "lucide-react"

import { BarcodeStamp } from "@/components/ui/BarcodeStamp"
import { siteConfig } from "@/config/site"
import { formatDate } from "@/lib/utils"

interface OperatorSidebarProps {
  postCount: number
  totalWords: number
  latestDate?: string
  tags: { tag: string; count: number }[]
}

// Compact 14 x 3 Endfield telemetry heartbeat matrix
const TELEMETRY_MATRIX: (0 | 1 | 2 | 3)[] = [
  1, 0, 2, 1, 3, 2, 1, 2, 1, 0, 2, 1, 3, 2,
  2, 3, 1, 2, 1, 0, 2, 3, 1, 2, 0, 3, 2, 1,
  0, 1, 2, 3, 2, 1, 0, 2, 3, 1, 2, 3, 3, 2,
]

const CELL_TONES: Record<0 | 1 | 2 | 3, string> = {
  0: "bg-elevated border border-hairline/60",
  1: "bg-ink-muted/35",
  2: "bg-strong/80 dark:bg-ink/60",
  3: "bg-accent shadow-[0_0_6px_rgba(255,230,0,0.45)]",
}

export function OperatorSidebar({
  postCount,
  totalWords,
  latestDate,
  tags,
}: OperatorSidebarProps) {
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

        {/* Operational Telemetry Matrix */}
        <div className="mt-6 border-t border-hairline pt-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
            <span>TELEMETRY MATRIX</span>
            <span className="text-accent-text">SYNC: OK</span>
          </div>

          <div
            aria-hidden="true"
            className="mt-2.5 grid grid-cols-14 gap-1 border border-hairline bg-canvas/60 p-2"
          >
            {TELEMETRY_MATRIX.map((level, idx) => (
              <span
                key={idx}
                className={`aspect-square w-full ${CELL_TONES[level]}`}
              />
            ))}
          </div>

          <div className="mt-2.5 flex items-center justify-between text-xs text-ink-secondary">
            <span>
              <strong className="font-mono font-semibold text-ink">{postCount}</strong> 篇笔记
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
