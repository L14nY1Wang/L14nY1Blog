import type { Metadata } from "next"
import Link from "next/link"

import { ArchiveFilter } from "@/components/post/ArchiveFilter"
import { getAllCategories, getAllPosts, getAllTags } from "@/lib/content/posts"

export const metadata: Metadata = {
  title: "归档",
  description: "全部技术笔记与文章归档，按时间顺序整理。",
}

export default function ArchivePage() {
  const posts = getAllPosts()
  const categories = getAllCategories()
  const tags = getAllTags()

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-12">
      <header className="cut-md border border-strong/70 bg-surface p-6 sm:p-8 dark:border-hairline">
        <p className="font-mono text-xs tracking-[0.18em] text-accent-text">
          ARCHIVE {"//"} {String(posts.length).padStart(2, "0")} ENTRIES
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          文章归档
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          全部 AI 基础设施技术笔记，按发布时间倒序排列。
        </p>
      </header>

      <div className="mt-6 border border-hairline bg-surface p-6 sm:p-8">
        <ArchiveFilter posts={posts} categories={categories} />
      </div>

      {tags.length > 0 && (
        <section className="mt-6 border border-hairline bg-surface p-6 sm:p-8">
          <div className="flex items-baseline justify-between border-b border-hairline pb-3">
            <h2 className="font-display text-base font-bold text-ink">
              全部标签
            </h2>
            <span className="font-mono text-xs text-ink-muted">TAG INDEX</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map(({ tag, count }) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="inline-flex items-center gap-1.5 border border-hairline bg-canvas/70 px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-strong hover:bg-accent hover:text-accent-ink"
              >
                <span>#{tag}</span>
                <span className="opacity-65">{count}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
