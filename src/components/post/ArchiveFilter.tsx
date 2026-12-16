"use client"

import { useState } from "react"
import Link from "next/link"

import type { PostMeta } from "@/lib/content/types"
import { cn, formatDate } from "@/lib/utils"

interface ArchiveFilterProps {
  posts: PostMeta[]
  categories: { category: string; count: number }[]
}

export function ArchiveFilter({ posts, categories }: ArchiveFilterProps) {
  const [activeCategory, setActiveCategory] = useState<string>("全部")

  const filtered =
    activeCategory === "全部"
      ? posts
      : posts.filter((post) => post.frontmatter.category === activeCategory)

  const groupedByYear = filtered.reduce<Map<string, PostMeta[]>>((map, post) => {
    const year = post.frontmatter.date.slice(0, 4)
    const list = map.get(year) ?? []
    list.push(post)
    map.set(year, list)
    return map
  }, new Map())

  const years = Array.from(groupedByYear.keys()).sort((a, b) => b.localeCompare(a))

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-2 border-b border-hairline">
        {["全部", ...categories.map((c) => c.category)].map((category) => {
          const active = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "relative shrink-0 cursor-pointer pb-3 text-sm font-medium transition-colors",
                active ? "text-ink" : "text-ink-muted hover:text-ink-secondary"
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

      {years.length === 0 ? (
        <p className="mt-10 text-sm text-ink-muted">当前分类暂无文章。</p>
      ) : (
        <div className="mt-10 space-y-12">
          {years.map((year) => {
            const yearPosts = groupedByYear.get(year) ?? []
            return (
              <section key={year}>
                <div className="flex items-baseline gap-3">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                    {year}
                  </h2>
                  <span className="font-mono text-xs text-ink-muted">
                    {yearPosts.length} 篇
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
                  {yearPosts.map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/posts/${post.slug}`}
                        className="group flex flex-col gap-2 py-5 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                          <time
                            dateTime={post.frontmatter.date}
                            className="shrink-0 font-mono text-xs text-ink-muted"
                          >
                            {formatDate(post.frontmatter.date)}
                          </time>
                          <span className="font-display text-base font-semibold text-ink transition-colors group-hover:text-accent-text sm:text-lg">
                            {post.frontmatter.title}
                          </span>
                        </div>
                        <span className="shrink-0 text-xs text-ink-muted">
                          {post.frontmatter.category} · {post.readingTimeMinutes} 分钟
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
