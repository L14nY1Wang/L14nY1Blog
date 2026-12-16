import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Github, Mail, Rss } from "lucide-react"

import { siteConfig } from "@/config/site"
import { formatDate } from "@/lib/utils"

interface OperatorSidebarProps {
  postCount: number
  totalWords: number
  latestDate?: string
  tags: { tag: string; count: number }[]
}

export function OperatorSidebar({
  postCount,
  totalWords,
  latestDate,
  tags,
}: OperatorSidebarProps) {
  return (
    <aside className="space-y-9">
      {/* Author identity — calm, clean, Endfield-accented */}
      <div className="border border-hairline border-t-2 border-t-accent bg-surface p-6">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0">
            <div className="clip-octagon relative h-full w-full overflow-hidden bg-elevated">
              <Image
                src="/images/operator-avatar.jpg"
                alt={siteConfig.author.name}
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rotate-45 border border-strong bg-accent"
            />
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold tracking-tight text-ink">
              {siteConfig.author.name}
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              {siteConfig.author.role}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-[1.8] text-ink-secondary">
          {siteConfig.author.bio}
        </p>

        <div className="mt-5 flex items-center gap-4 border-t border-hairline pt-4 text-xs text-ink-secondary">
          <a
            href={siteConfig.author.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <Github aria-hidden="true" className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <Mail aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
          <a
            href="/rss.xml"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            <Rss aria-hidden="true" className="h-3.5 w-3.5" />
            <span>RSS</span>
          </a>
        </div>
      </div>

      {/* Curated Tags — open typography, zero cluttered boxes */}
      {tags.length > 0 && (
        <div>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xs font-semibold tracking-wider text-ink">
              主题标签
            </h3>
            <span className="font-mono text-[11px] text-ink-muted">TAGS</span>
          </div>
          <div className="mt-3.5 flex flex-wrap gap-x-2 gap-y-2">
            {tags.map(({ tag }) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:bg-accent hover:text-accent-ink"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Minimal quiet blog pulse */}
      <div className="border-t border-hairline pt-6">
        <p className="text-xs leading-relaxed text-ink-muted">
          共收录 <span className="font-mono font-semibold text-ink">{postCount}</span> 篇笔记 ·{" "}
          <span className="font-mono font-semibold text-ink">
            {(totalWords / 1000).toFixed(1)}k
          </span>{" "}
          字
          {latestDate ? (
            <>
              {" "}
              · 最近更新 <span className="font-mono">{formatDate(latestDate)}</span>
            </>
          ) : null}
        </p>
        <Link
          href="/about"
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-accent-text"
        >
          <span>了解更多与技术栈</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  )
}
