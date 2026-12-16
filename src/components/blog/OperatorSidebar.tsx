import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Github, Mail, Rss, Terminal } from "lucide-react"

import { BarcodeStamp } from "@/components/ui/BarcodeStamp"
import { siteConfig, type Locale } from "@/config/site"
import { localizePath, type Dictionary } from "@/i18n"
import type { PostMeta } from "@/lib/content/types"
import { formatDate } from "@/lib/utils"

interface OperatorSidebarProps {
  locale: Locale
  dict: Dictionary
  posts: PostMeta[]
  tags: { tag: string; count: number }[]
  totalWords: number
}

// Deterministic Endfield operational telemetry cadence matrix (14 x 4 = 56 cells)
const TELEMETRY_MATRIX: (0 | 1 | 2 | 3)[] = [
  1, 0, 2, 1, 3, 2, 1, 2, 1, 0, 2, 1, 3, 2,
  2, 3, 1, 2, 1, 0, 2, 3, 1, 2, 0, 3, 2, 1,
  0, 1, 2, 3, 2, 1, 0, 2, 3, 1, 2, 3, 3, 2,
  1, 0, 1, 2, 1, 2, 3, 1, 0, 2, 3, 1, 2, 3,
]

const CELL_TONES: Record<0 | 1 | 2 | 3, string> = {
  0: "bg-elevated border border-hairline/60",
  1: "bg-ink-muted/35",
  2: "bg-strong/80 dark:bg-ink/60",
  3: "bg-accent shadow-[0_0_6px_rgba(255,230,0,0.45)]",
}

export function OperatorSidebar({
  locale,
  dict,
  posts,
  tags,
  totalWords,
}: OperatorSidebarProps) {
  const recentPosts = posts.slice(0, 3)

  return (
    <aside className="relative overflow-hidden border border-strong/70 bg-surface dark:border-hairline">
      {/* Top mechanical bevel bar */}
      <div className="flex items-center justify-between border-b border-hairline bg-elevated/60 px-4 py-2">
        <span className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
          DOSSIER {"//"} OP-01
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-ink-secondary uppercase">
          <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
          {dict.common.systemOnline}
        </span>
      </div>

      {/* Corner registration brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-9 left-2.5 h-3 w-3 border-t border-l border-ink-muted/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-9 right-2.5 h-3 w-3 border-t border-r border-ink-muted/60"
      />

      <div className="p-5 sm:p-6">
        {/* Octagonal Operator Emblem / Avatar */}
        <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
          {/* Outer octagonal CAD frame SVG */}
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

          {/* 4 Endfield Yellow directional chevrons */}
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

          <div className="clip-octagon relative h-[100px] w-[100px] overflow-hidden bg-elevated">
            <Image
              src="/images/operator-avatar.jpg"
              alt={siteConfig.author.name}
              fill
              sizes="100px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Author identity */}
        <div className="mt-5 text-center">
          <div className="inline-flex items-center gap-2">
            <h2 className="font-display text-lg font-bold tracking-tight text-ink">
              OP {"//"} {siteConfig.author.name}
            </h2>
            <span className="bg-strong px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-canvas dark:bg-accent dark:text-accent-ink">
              AI.INFRA
            </span>
          </div>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-ink-muted">
            @{siteConfig.author.handle} {"//"} {siteConfig.author.role[locale]}
          </p>
          <p className="mt-3 text-left text-xs leading-relaxed text-ink-secondary">
            {siteConfig.description[locale]}
          </p>
        </div>

        {/* Quick endpoints */}
        <div className="mt-4 grid grid-cols-4 gap-1.5">
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            aria-label="Email"
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={`/rss.xml${locale === "en" ? "?locale=en" : ""}`}
            aria-label="RSS Feed"
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Rss className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <Link
            href={localizePath(locale, "/about")}
            aria-label={dict.home.aboutLink}
            className="flex h-9 items-center justify-center border border-hairline bg-canvas/70 text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Operational Telemetry Matrix */}
        <div className="mt-6 border-t border-hairline pt-5">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
            <span>OPERATIONAL METRICS</span>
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

          <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-ink-secondary uppercase">
            <span>
              {String(posts.length).padStart(2, "0")} {dict.home.statsPosts}
            </span>
            <span>{(totalWords / 1000).toFixed(1)}K {dict.common.words}</span>
            <span>
              {posts[0] ? formatDate(posts[0].frontmatter.date, locale) : "—"}
            </span>
          </div>
        </div>

        {/* Tags Index */}
        {tags.length > 0 && (
          <div className="mt-6 border-t border-hairline pt-5">
            <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
              {dict.archive.tagsTitle} {"//"} INDEX
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {tags.map(({ tag, count }) => (
                <Link
                  key={tag}
                  href={localizePath(locale, `/tags/${encodeURIComponent(tag)}`)}
                  className="inline-flex items-center gap-1 border border-hairline bg-canvas/70 px-2 py-0.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
                >
                  <span>#{tag}</span>
                  <span className="text-[10px] opacity-65">{count}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Recent Field Log Feeds + Industrial Barcode Stamps */}
        {recentPosts.length > 0 && (
          <div className="mt-6 border-t border-hairline pt-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                FIELD LOG FEEDS
              </p>
              <Link
                href={localizePath(locale, "/archive")}
                className="inline-flex items-center gap-0.5 font-mono text-[10px] tracking-wider text-accent-text uppercase hover:text-ink"
              >
                {dict.home.viewAll}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-3 space-y-3 border-l border-hairline pl-3">
              {recentPosts.map((post) => (
                <li key={post.slug} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[15.5px] h-1.5 w-1.5 bg-strong dark:bg-accent"
                  />
                  <Link
                    href={localizePath(locale, `/posts/${post.slug}`)}
                    className="group flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[10px] tracking-wider text-ink-muted">
                        {formatDate(post.frontmatter.date, locale)} · {post.readingTimeMinutes}m
                      </p>
                      <p className="mt-0.5 line-clamp-1 font-display text-xs font-semibold text-ink transition-colors group-hover:text-accent-text">
                        {post.frontmatter.title}
                      </p>
                    </div>
                    <BarcodeStamp
                      serial={post.frontmatter.code ?? "DOC"}
                      compact
                      className="shrink-0 opacity-75 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Bottom hazard stripe */}
      <div aria-hidden="true" className="h-2 w-full bg-hazard-stripe" />
    </aside>
  )
}
