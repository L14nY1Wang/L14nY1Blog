import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { TechBadge } from "@/components/ui/TechBadge";
import type { Locale } from "@/config/site";
import { localizePath, type Dictionary } from "@/i18n";
import type { PostMeta } from "@/lib/content/types";
import { formatDate } from "@/lib/utils";

interface LeadDispatchCardProps {
  post: PostMeta;
  locale: Locale;
  dict: Dictionary;
  indexNumber?: string;
}

export function LeadDispatchCard({
  post,
  locale,
  dict,
  indexNumber,
}: LeadDispatchCardProps) {
  const { frontmatter } = post;
  const href = localizePath(locale, `/posts/${post.slug}`);
  const dispatchNumber = indexNumber ?? "01";
  const metaCode = frontmatter.code ?? "DOC-001";
  const figureCode = frontmatter.code ?? "CAD";

  return (
    <article className="group relative cut-md border border-strong/75 bg-surface transition-colors hover:border-strong dark:border-strong">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-5 z-20 font-display text-7xl sm:text-8xl font-black leading-none text-ink/[0.06] dark:text-ink/[0.08] select-none"
      >
        {dispatchNumber}
      </span>

      <div className="relative z-10 grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-strong text-canvas dark:bg-accent dark:text-accent-ink font-mono text-[10px] font-bold tracking-[0.18em] px-2 py-0.5">
              DISPATCH {dispatchNumber}
            </span>
            <TechBadge variant="outline">{frontmatter.category}</TechBadge>
            {post.isFallback && (
              <TechBadge variant="telemetry">FALLBACK</TechBadge>
            )}
          </div>

          <Link
            href={href}
            className="font-display text-2xl sm:text-3xl font-bold leading-[1.18] tracking-tight text-ink transition-colors group-hover:text-accent-text"
          >
            {frontmatter.title}
          </Link>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            <span>{metaCode}</span>
            <span aria-hidden="true" className="text-accent-text">
              {"//"}
            </span>
            <time dateTime={frontmatter.date}>
              {formatDate(frontmatter.date, locale)}
            </time>
            <span aria-hidden="true" className="text-accent-text">
              {"//"}
            </span>
            <span>
              {post.readingTimeMinutes} {dict.common.minRead}
            </span>
          </div>

          <p className="line-clamp-3 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
            {frontmatter.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {frontmatter.tags.slice(0, 3).map((tag) => (
                <TechBadge key={tag} variant="outline">
                  {tag}
                </TechBadge>
              ))}
            </div>
            <Link
              href={href}
              className="cut-sm inline-flex items-center gap-2 bg-strong px-4 py-2 font-mono text-xs font-semibold tracking-wider text-canvas uppercase transition-colors group-hover:bg-accent group-hover:text-accent-ink dark:bg-accent dark:text-accent-ink"
            >
              {dict.common.readMore}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline bg-[#EFF1F4] dark:bg-[#101216]">
            {frontmatter.cover ? (
              <Image
                src={frontmatter.cover}
                alt={frontmatter.title}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03] dark:brightness-90 dark:contrast-110"
                priority
              />
            ) : null}
            <span className="pointer-events-none absolute top-3 left-3 z-10 border border-strong/50 bg-canvas/90 px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em] text-ink uppercase">
              FIG {"//"} {figureCode}
            </span>
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-4 w-4 border-t-2 border-l-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-4 w-4 border-t-2 border-r-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-4 w-4 border-b-2 border-l-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 h-4 w-4 border-b-2 border-r-2 border-accent"
      />
    </article>
  );
}
