import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ChamferCard } from "@/components/ui/ChamferCard";
import { TechBadge } from "@/components/ui/TechBadge";
import type { Locale } from "@/config/site";
import { localizePath, type Dictionary } from "@/i18n";
import type { PostMeta } from "@/lib/content/types";
import { formatDate } from "@/lib/utils";

interface PostCardProps {
  post: PostMeta;
  locale: Locale;
  dict: Dictionary;
  featured?: boolean;
}

export function PostCard({ post, locale, dict, featured = false }: PostCardProps) {
  const { frontmatter } = post;
  const href = localizePath(locale, `/posts/${post.slug}`);

  return (
    <ChamferCard
      interactive
      cut={featured ? "md" : "sm"}
      cornerMarks={featured}
      indexLabel={frontmatter.code ?? "LOG"}
      className="h-full"
    >
      <Link href={href} className="flex h-full flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink/60">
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

        <h3 className="text-lg font-semibold text-ink">{frontmatter.title}</h3>

        <p className="line-clamp-2 text-sm text-ink/60">{frontmatter.summary}</p>

        {frontmatter.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {frontmatter.tags.slice(0, 4).map((tag) => (
              <TechBadge key={tag} variant="telemetry">
                {tag}
              </TechBadge>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-1 text-sm font-medium text-accent">
          {dict.common.readMore}
          <ArrowRight className="size-4" aria-hidden="true" />
        </div>
      </Link>
    </ChamferCard>
  );
}
