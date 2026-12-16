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
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.18em] text-ink-muted">
          ARCHIVE · {String(posts.length).padStart(2, "0")}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          文章归档
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          全部 AI 基础设施技术笔记，按发布时间倒序排列。
        </p>
      </header>

      <div className="mt-10">
        <ArchiveFilter posts={posts} categories={categories} />
      </div>

      {tags.length > 0 && (
        <section className="mt-16 border-t border-hairline pt-10">
          <h2 className="text-sm font-semibold text-ink">全部标签</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map(({ tag, count }) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="inline-flex items-center gap-1.5 bg-surface px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <span>#{tag}</span>
                <span className="opacity-60">{count}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
