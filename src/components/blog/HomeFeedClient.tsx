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
    <div>
      {/* Calm underlined editorial category bar */}
      <div className="flex items-end justify-between gap-4 border-b border-hairline">
        <div
          role="tablist"
          aria-label="文章分类筛选"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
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
                  "relative shrink-0 cursor-pointer pb-3.5 text-sm font-medium transition-colors focus-visible:outline-none",
                  active
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink-secondary"
                )}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-[2.5px] transition-transform duration-200",
                    active ? "scale-x-100 bg-accent" : "scale-x-0 bg-strong/30"
                  )}
                />
              </button>
            )
          })}
        </div>

        <span className="hidden shrink-0 pb-3.5 font-mono text-xs text-ink-muted sm:inline">
          {String(filtered.length).padStart(2, "0")} 篇
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 border border-hairline bg-surface px-6 py-16 text-center text-sm text-ink-muted">
          当前分类暂无文章。
        </div>
      ) : (
        <>
          {/* Lead Editorial Story */}
          <div className="mt-8">
            <LeadDispatchCard post={leadPost} />
          </div>

          {/* Airy Editorial Magazine Feed */}
          {restPosts.length > 0 && (
            <div className="mt-8 divide-y divide-hairline border-t border-hairline">
              {restPosts.map((post, idx) => {
                const { frontmatter } = post
                return (
                  <article key={post.slug} className="group py-8">
                    <Link
                      href={`/posts/${post.slug}`}
                      className="grid items-center gap-6 focus-visible:outline-none sm:grid-cols-[minmax(0,1fr)_208px]"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
                          <span className="font-mono font-semibold text-accent-text">
                            {String(idx + 2).padStart(2, "0")}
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

                        <h3 className="mt-2.5 font-display text-xl leading-[1.35] font-bold tracking-tight text-ink transition-colors group-hover:text-accent-text sm:text-[22px]">
                          {frontmatter.title}
                        </h3>

                        <p className="mt-2.5 line-clamp-2 text-[15px] leading-[1.75] text-ink-secondary">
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
                            sizes="(max-width: 640px) 100vw, 208px"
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

          {/* Clean Archive Link */}
          <div className="mt-4 border-t border-hairline pt-6">
            <Link
              href="/archive"
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
            >
              <span>查看全部归档</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </>
      )}
    </div>
  )
}
