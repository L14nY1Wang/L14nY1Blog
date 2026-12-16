import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import type { PostMeta } from "@/lib/content/types"
import { formatDate } from "@/lib/utils"

interface PostCardProps {
  post: PostMeta
}

export function PostCard({ post }: PostCardProps) {
  const { frontmatter } = post

  return (
    <article className="group border border-hairline bg-surface transition-colors hover:border-strong/60">
      <Link href={`/posts/${post.slug}`} className="flex h-full flex-col">
        {frontmatter.cover && (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-hairline bg-[#EFF1F4] dark:bg-[#101216]">
            <Image
              src={frontmatter.cover}
              alt={frontmatter.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] dark:brightness-90 dark:contrast-110"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
            <span className="font-medium text-accent-text">
              {frontmatter.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={frontmatter.date} className="font-mono">
              {formatDate(frontmatter.date)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTimeMinutes} 分钟阅读</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl leading-snug font-bold text-ink transition-colors group-hover:text-accent-text">
            {frontmatter.title}
          </h3>

          <p className="mt-2.5 line-clamp-2 text-sm leading-[1.75] text-ink-secondary">
            {frontmatter.summary}
          </p>

          <div className="mt-auto flex items-center justify-between pt-5">
            <div className="flex flex-wrap gap-2.5 font-mono text-xs text-ink-muted">
              {frontmatter.tags.slice(0, 3).map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 text-ink-muted transition-all group-hover:translate-x-1 group-hover:text-accent-text"
            />
          </div>
        </div>
      </Link>
    </article>
  )
}
