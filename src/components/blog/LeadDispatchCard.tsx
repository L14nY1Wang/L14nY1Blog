import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import type { PostMeta } from "@/lib/content/types"
import { formatDate } from "@/lib/utils"

interface LeadDispatchCardProps {
  post: PostMeta
  indexNumber?: string
}

export function LeadDispatchCard({
  post,
  indexNumber = "01",
}: LeadDispatchCardProps) {
  const { frontmatter } = post
  const href = `/posts/${post.slug}`

  return (
    <article className="group relative cut-md border border-strong/75 bg-surface transition-colors duration-300 hover:border-strong dark:border-strong">
      {/* Mechanical bevel accent bars */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-6 h-[3px] w-16 bg-strong dark:bg-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-0 h-[3px] w-16 bg-strong dark:bg-accent"
      />

      {/* 4 Endfield Yellow inner L-corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-accent transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-accent transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-accent transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r-2 border-b-2 border-accent transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5"
      />

      {/* Oversized ghosted index numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-6 select-none font-display text-7xl leading-none font-black text-ink/[0.055] sm:text-8xl dark:text-ink/[0.08]"
      >
        {indexNumber}
      </span>

      <Link
        href={href}
        className="grid gap-7 p-6 focus-visible:outline-none sm:p-8 lg:grid-cols-12 lg:items-center"
      >
        {/* Editorial Column — generous 7 cols for crisp Chinese typography */}
        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bg-strong px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.18em] text-canvas dark:bg-accent dark:text-accent-ink">
              DISPATCH {indexNumber}
            </span>
            <span className="text-xs font-semibold text-accent-text">
              {frontmatter.category}
            </span>
            <span aria-hidden="true" className="text-ink-muted">
              ·
            </span>
            <time
              dateTime={frontmatter.date}
              className="font-mono text-xs text-ink-muted"
            >
              {formatDate(frontmatter.date)}
            </time>
            <span aria-hidden="true" className="text-ink-muted">
              ·
            </span>
            <span className="text-xs text-ink-muted">
              约 {post.readingTimeMinutes} 分钟
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl leading-[1.3] font-bold tracking-tight text-ink transition-colors group-hover:text-accent-text sm:text-[28px]">
            {frontmatter.title}
          </h2>

          <p className="mt-3.5 text-[15px] leading-[1.8] text-ink-secondary">
            {frontmatter.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
              {frontmatter.tags.slice(0, 4).map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>

            <span className="cut-sm inline-flex items-center gap-1.5 bg-strong px-4 py-2 text-xs font-semibold tracking-wider text-canvas transition-colors group-hover:bg-accent group-hover:text-accent-ink dark:bg-accent dark:text-accent-ink">
              <span>阅读全文</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>

        {/* Calibrated CAD Blueprint Cover Viewport */}
        {frontmatter.cover && (
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-[#EFF1F4] lg:col-span-5 dark:bg-[#101216]">
            <Image
              src={frontmatter.cover}
              alt={frontmatter.title}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] dark:brightness-90 dark:contrast-110"
              priority
            />
            <span className="absolute top-2.5 left-2.5 border border-hairline bg-canvas/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-ink-secondary">
              FIG {"//"} {frontmatter.code ?? "CAD"}
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-2 font-mono text-[10px] leading-none text-ink-muted"
            >
              +
            </span>
          </div>
        )}
      </Link>
    </article>
  )
}
