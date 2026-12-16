"use client"

import { useState } from "react"
import { PostCard } from "@/components/post/PostCard"
import type { Locale } from "@/config/site"
import type { Dictionary } from "@/i18n"
import type { PostMeta } from "@/lib/content/types"
import { cn } from "@/lib/utils"

export interface ArchiveFilterProps {
  posts: PostMeta[]
  categories: { category: string; count: number }[]
  locale: Locale
  dict: Dictionary
}

export function ArchiveFilter({ posts, categories, locale, dict }: ArchiveFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredPosts = selectedCategory
    ? posts.filter((post) => post.frontmatter.category === selectedCategory)
    : posts

  const sortedPosts = [...filteredPosts].sort((a, b) =>
    b.frontmatter.date.localeCompare(a.frontmatter.date),
  )

  const yearGroups: { year: string; posts: PostMeta[] }[] = []
  for (const post of sortedPosts) {
    const year = post.frontmatter.date.slice(0, 4)
    const last = yearGroups[yearGroups.length - 1]
    if (last && last.year === year) {
      last.posts.push(post)
    } else {
      yearGroups.push({ year, posts: [post] })
    }
  }

  return (
    <div>
      <div
        role="group"
        aria-label={dict.archive.filterByCategory}
        className="mb-8 flex flex-wrap items-center gap-2 border-b border-hairline pb-4"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === null}
          onClick={() => setSelectedCategory(null)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
            selectedCategory === null
              ? "border-accent bg-accent font-semibold text-accent-ink"
              : "border-hairline bg-surface text-ink-secondary hover:border-strong hover:text-ink",
          )}
        >
          <span>{dict.archive.allCategories}</span>
          <span className="opacity-60">{String(posts.length).padStart(2, "0")}</span>
        </button>
        {categories.map(({ category, count }) => {
          const active = selectedCategory === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text",
                active
                  ? "border-accent bg-accent font-semibold text-accent-ink"
                  : "border-hairline bg-surface text-ink-secondary hover:border-strong hover:text-ink",
              )}
            >
              <span>{category}</span>
              <span className="opacity-60">{String(count).padStart(2, "0")}</span>
            </button>
          )
        })}
        <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
          {String(filteredPosts.length).padStart(2, "0")} {dict.archive.totalPosts}
        </span>
      </div>

      {yearGroups.length === 0 ? (
        <p className="border border-hairline bg-surface px-4 py-6 text-sm text-ink-secondary">
          {dict.common.noResults}
        </p>
      ) : (
        yearGroups.map((group) => (
          <section key={group.year} className="mb-10 last:mb-0">
            <header className="mb-4 flex items-center gap-4">
              <h2 className="font-mono text-sm font-semibold tracking-widest text-ink">
                {group.year} {"//"} {String(group.posts.length).padStart(2, "0")}
              </h2>
              <div className="h-px flex-1 bg-hairline" aria-hidden="true" />
            </header>
            <div className="grid gap-4">
              {group.posts.map((post) => (
                <PostCard key={post.slug} post={post} locale={locale} dict={dict} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
