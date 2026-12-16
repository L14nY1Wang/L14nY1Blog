"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { LeadDispatchCard } from "@/components/blog/LeadDispatchCard"
import type { PostMeta } from "@/lib/content/types"
import { cn, formatDate } from "@/lib/utils"

interface HomeFeedClientProps {
  posts: PostMeta[]
  categories: { category: string; count: number }[]
}

export function HomeFeedClient({ posts, categories }: HomeFeedClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("全部")

  const filtered =
    activeCategory === "全部"
      ? posts
      : posts.filter((post) => post.frontmatter.category === activeCategory)

  const [leadPost, ...restPosts] = filtered

  return (
    <div className="space-y-5">
      {/* Solid Mechanical Control Header */}
      <div className="border border-hairline bg-surface px-4 py-3.5 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ink uppercase">
              FIELD LOG {"//"} DISPATCHES
            </span>
            <span className="font-mono text-xs text-ink-muted">
              [{String(filtered.length).padStart(2, "0")}]
            </span>
          </div>
          <span className="hidden bg-strong px-2.5 py-0.5 font-mono text-[10px] tracking-[0.18em] text-canvas sm:inline-flex dark:bg-elevated dark:text-ink">
            CYCLE 2026 {"//"} REV 2.0
          </span>
        </div>

        <div
          role="tablist"
          aria-label="文章分类筛选"
          className="mt-3 flex flex-wrap items-center gap-2 border-t border-hairline pt-3"
        >
          {["全部", ...categories.map((c) => c.category)].map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "cut-sm cursor-pointer border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
                  active
                    ? "border-strong bg-accent font-semibold text-accent-ink"
                    : "border-hairline bg-canvas/60 text-ink-secondary hover:border-strong hover:text-ink"
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-hairline bg-surface px-6 py-16 text-center text-sm text-ink-muted">
          当前分类暂无文章。
        </div>
      ) : (
        <>
          {/* Lead Mechanical Dispatch */}
          <LeadDispatchCard post={leadPost} indexNumber="01" />

          {/* Solid High-Tech Editorial Article Cards — ZERO gridline interference behind text */}
          {restPosts.length > 0 && (
            <div className="space-y-4">
              {restPosts.map((post, idx) => {
                const { frontmatter } = post
                const num = String(idx + 2).padStart(2, "0")

                return (
                  <article
                    key={post.slug}
                    className="group relative cut-sm border border-hairline bg-surface transition-colors duration-200 hover:border-strong"
                  >
                    {/* Left mechanical indicator rail */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-strong/20 transition-colors duration-200 group-hover:bg-accent"
                    />
                    {/* Corner calibration mark */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2 right-2.5 select-none font-mono text-[10px] text-ink-muted/70"
                    >
                      +
                    </span>

                    <Link
                      href={`/posts/${post.slug}`}
                      className="grid items-center gap-5 p-5 pl-6 focus-visible:outline-none sm:grid-cols-[minmax(0,1fr)_200px] sm:p-6 sm:pl-7"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
                          <span className="font-mono font-bold text-accent-text">
                            {num} {"//"}
                          </span>
                          <span className="font-medium text-ink-secondary">
                            {frontmatter.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={frontmatter.date} className="font-mono">
                            {formatDate(frontmatter.date)}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span>{post.readingTimeMinutes} 分钟阅读</span>
                        </div>

                        <h3 className="mt-2 font-display text-xl leading-[1.35] font-bold tracking-tight text-ink transition-colors group-hover:text-accent-text">
                          {frontmatter.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-[14.5px] leading-[1.75] text-ink-secondary">
                          {frontmatter.summary}
                        </p>

                        <div className="mt-3.5 flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
                          {frontmatter.tags.slice(0, 3).map((tag) => (
                            <span key={tag}>#{tag}</span>
                          ))}
                        </div>
                      </div>

                      {frontmatter.cover && (
                        <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-[#EFF1F4] dark:bg-[#101216]">
                          <Image
                            src={frontmatter.cover}
                            alt={frontmatter.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 200px"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] dark:brightness-90 dark:contrast-110"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                          />
                        </div>
                      )}
                    </Link>
                  </article>
                )
              })}
            </div>
          )}

          {/* Solid Archive Bar */}
          <Link
            href="/archive"
            className="group flex items-center justify-between border border-hairline bg-surface px-5 py-3.5 text-sm font-medium text-ink-secondary transition-colors hover:border-strong hover:text-ink"
          >
            <span className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              <span>浏览全部文章归档</span>
              <span className="font-mono text-xs text-ink-muted">
                · 共 {String(posts.length).padStart(2, "0")} 篇
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-text"
            />
          </Link>
        </>
      )}
    </div>
  )
}
