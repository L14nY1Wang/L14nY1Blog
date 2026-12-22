import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { PostCard } from "@/components/post/PostCard"
import { getAllPosts, getAllTags } from "@/lib/content/posts"

export const dynamicParams = false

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
    description: `包含标签 #${tag} 的全部文章与分享。`,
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
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-12">
      <Link
        href="/archive"
        className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-1.5 text-xs text-ink-secondary transition-colors hover:border-strong hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
        <span>返回归档</span>
      </Link>

      <header className="cut-md mt-5 border border-strong/70 bg-surface p-6 sm:p-8 dark:border-hairline">
        <p className="font-mono text-xs tracking-[0.18em] text-accent-text">
          TAG {"//"} {String(matched.length).padStart(2, "0")} ENTRIES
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
