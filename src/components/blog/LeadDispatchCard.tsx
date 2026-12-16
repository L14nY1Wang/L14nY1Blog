import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import type { PostMeta } from "@/lib/content/types"
import { formatDate } from "@/lib/utils"

interface LeadDispatchCardProps {
  post: PostMeta
}

export function LeadDispatchCard({ post }: LeadDispatchCardProps) {
  const { frontmatter } = post
  const href = `/posts/${post.slug}`

  return (
    <article className="group relative border border-hairline bg-surface transition-colors duration-300 hover:border-strong/50">
      {/* Restrained Endfield yellow corner ticks (top-left & bottom-right only) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 h-4 w-4 border-t-2 border-l-2 border-accent transition-all duration-300 group-hover:h-5 group-hover:w-5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-10 h-4 w-4 border-r-2 border-b-2 border-accent transition-all duration-300 group-hover:h-5 group-hover:w-5"
      />

      <Link href={href} className="block focus-visible:outline-none">
        {frontmatter.cover && (
          <div className="relative aspect-[21/9] w-full overflow-hidden border-b border-hairline bg-[#EFF1F4] dark:bg-[#101216]">
            <Image
              src={frontmatter.cover}
              alt={frontmatter.title}
              fill
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] dark:brightness-90 dark:contrast-110"
              priority
            />
            <span className="absolute right-3 bottom-3 bg-canvas/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-ink-secondary">
              FIG.01 {frontmatter.code ? `· ${frontmatter.code}` : ""}
            </span>
          </div>
        )}

        <div className="p-6 sm:p-8 lg:p-9">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
            <span className="font-medium text-accent-text">
              {frontmatter.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={frontmatter.date} className="font-mono">
              {formatDate(frontmatter.date)}
            </time>
            <span aria-hidden="true">·</span>
            <span>约 {post.readingTimeMinutes} 分钟阅读</span>
          </div>

          <h2 className="mt-3 font-display text-2xl leading-[1.3] font-bold tracking-tight text-ink transition-colors group-hover:text-accent-text sm:text-[30px]">
            {frontmatter.title}
          </h2>

          <p className="mt-3.5 max-w-2xl text-[15px] leading-[1.8] text-ink-secondary sm:text-base">
            {frontmatter.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
              {frontmatter.tags.slice(0, 4).map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent-text">
              <span>阅读全文</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
