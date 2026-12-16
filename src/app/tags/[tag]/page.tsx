import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { PostCard } from "@/components/post/PostCard"
import { getAllPosts, getAllTags } from "@/lib/content/posts"

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }))
}

function decodeTag(raw: string): string {
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const { tag: raw } = await params
  const tag = decodeTag(raw)
  return {
    title: `#${tag}`,
    description: `包含标签 #${tag} 的所有技术笔记。`,
  }
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>
}) {
  const { tag: raw } = await params
  const tag = decodeTag(raw)
  const normalized = tag.toLowerCase()
  const matched = getAllPosts().filter((post) =>
    post.frontmatter.tags.some((item) => item.toLowerCase() === normalized)
  )

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/archive"
        className="inline-flex items-center gap-1.5 text-xs text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
        <span>返回归档</span>
      </Link>

      <header className="mt-6">
        <p className="font-mono text-xs tracking-[0.18em] text-ink-muted">
          TAG · {String(matched.length).padStart(2, "0")} 篇
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          #{tag}
        </h1>
      </header>

      {matched.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {matched.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-10 border border-hairline bg-surface p-8 text-sm text-ink-muted">
          该标签下暂无文章。
        </p>
      )}
    </div>
  )
}
