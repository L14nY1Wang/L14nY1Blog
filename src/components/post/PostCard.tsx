import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { ChamferCard } from "@/components/ui/ChamferCard"
import { TechBadge } from "@/components/ui/TechBadge"
import type { Locale } from "@/config/site"
import { localizePath, type Dictionary } from "@/i18n"
import type { PostMeta } from "@/lib/content/types"
import { formatDate } from "@/lib/utils"

interface PostCardProps {
  post: PostMeta
  locale: Locale
  dict: Dictionary
  featured?: boolean
}

export function PostCard({ post, locale, dict, featured = false }: PostCardProps) {
  const { frontmatter } = post
  const href = localizePath(locale, `/posts/${post.slug}`)

  return (
    <ChamferCard
      interactive
      cut={featured ? "md" : "sm"}
      cornerMarks={featured}
      indexLabel={frontmatter.code ?? "LOG"}
      className="h-full"
    >
      <Link href={href} className="flex h-full flex-col gap-4">
        {frontmatter.cover && (
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-hairline bg-[#EFF1F4] dark:bg-[#101216]">
            <Image
              src={frontmatter.cover}
              alt={frontmatter.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] dark:brightness-90 dark:contrast-110"
            />
            <span className="absolute top-2 left-2 border border-hairline bg-canvas/90 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.18em] text-ink-secondary uppercase">
              FIG {"//"} {frontmatter.code ?? "CAD"}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
          <TechBadge>{frontmatter.category}</TechBadge>
          {post.isFallback && (
            <TechBadge variant="accent">{post.sourceLocale.toUpperCase()}</TechBadge>
          )}
          <span>{formatDate(frontmatter.date, locale)}</span>
          <span aria-hidden="true">{"//"}</span>
          <span>
            {post.readingTimeMinutes} {dict.common.minRead}
          </span>
        </div>

        <h3 className="font-display text-lg leading-snug font-bold text-ink transition-colors group-hover:text-accent-text">
          {frontmatter.title}
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-ink-secondary">
          {frontmatter.summary}
        </p>

        {frontmatter.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {frontmatter.tags.slice(0, 4).map((tag) => (
              <TechBadge key={tag} variant="telemetry">
                {tag}
              </TechBadge>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-ink uppercase transition-colors group-hover:text-accent-text">
          <span>{dict.common.readMore}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </div>
      </Link>
    </ChamferCard>
  )
}
